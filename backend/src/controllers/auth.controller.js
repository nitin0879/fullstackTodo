import { User } from "../models/user.model.js";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
};

//copy-pasted from chai-aur-code
const registerUser = async (req, res) => {
  try {
    const { email, userName, password } = req.body || {};

    if (
      [email, userName, password].some(
        (field) => typeof field !== "string" || field.trim() === "",
      )
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const normalizedEmail = email.trim().toLowerCase();
    const normalizedUserName = userName.trim().toLowerCase();

    const existedUser = await User.findOne({
      $or: [{ email: normalizedEmail }, { userName: normalizedUserName }],
    });

    if (existedUser) {
      return res
        .status(409)
        .json({ error: "User with email or userName already exists" });
    }

    const user = await User.create({
      email: normalizedEmail,
      password,
      userName: normalizedUserName,
    });

    const createdUser = await User.findById(user._id).select("-password");

    if (!createdUser) {
      return res
        .status(500)
        .json({ error: "Something went wrong while registering the user" });
    }

    return res.status(201).json({
      user: createdUser,
      message: "User registered successfully",
    });
  } catch (error) {
    if (error?.code === 11000) {
      return res
        .status(409)
        .json({ error: "User with email or userName already exists" });
    }
    return res
      .status(500)
      .json({ error: error?.message || "Failed to register user" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, userName, password } = req.body || {};

    const trimmedEmail =
      typeof email === "string" ? email.trim().toLowerCase() : "";
    const trimmedUserName =
      typeof userName === "string" ? userName.trim().toLowerCase() : "";

    if (
      (!trimmedUserName && !trimmedEmail) ||
      typeof password !== "string" ||
      !password
    ) {
      return res
        .status(400)
        .json({ error: "userName/email and password are required" });
    }

    const identityFilters = [];
    if (trimmedUserName) identityFilters.push({ userName: trimmedUserName });
    if (trimmedEmail) identityFilters.push({ email: trimmedEmail });

    const user = await User.findOne({
      $or: identityFilters,
    });

    if (!user) {
      return res.status(404).json({ error: "User does not exist" });
    }

    const isPasswordValid = await user.isPasswordCorrect(password);

    if (!isPasswordValid) {
      return res.status(401).json({ error: "Invalid user credentials" });
    }

    const accessToken = user.generateAccessToken();
    const loggedInUser = await User.findById(user._id).select("-password");

    return res
      .status(200)
      .cookie("accessToken", accessToken, cookieOptions)
      .json({
        user: loggedInUser,
        accessToken,
        message: "User logged in successfully",
      });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error?.message || "Failed to log in" });
  }
};
const logoutUser = async (req, res) => {
  try {
    return res
      .status(200)
      .clearCookie("accessToken", cookieOptions)
      .json({ message: "User logged out" });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error?.message || "Failed to log out" });
  }
};

const getCurrentUser = async (req, res) => {
  try {
    return res.status(200).json({
      user: req.user,
      message: "Current user fetched successfully",
    });
  } catch (error) {
    return res
      .status(500)
      .json({ error: error?.message || "Failed to fetch current user" });
  }
};

export { registerUser, loginUser, logoutUser, getCurrentUser };
