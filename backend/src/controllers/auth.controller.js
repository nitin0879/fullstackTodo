import { User } from "../models/user.model.js";

//copy-pasted from chai-aur-code
const registerUser = async (req, res) => {
  try {
    const { email, userName, password } = req.body;

    if (
      [email, userName, password].some((field) => !field || field.trim() === "")
    ) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const existedUser = await User.findOne({
      $or: [{ email }, { userName: userName.toLowerCase() }],
    });

    if (existedUser) {
      return res
        .status(409)
        .json({ error: "User with email or userName already exists" });
    }

    const user = await User.create({
      email,
      password,
      userName: userName.toLowerCase(),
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
    return res
      .status(500)
      .json({ error: error?.message || "Failed to register user" });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, userName, password } = req.body;

    if ((!userName && !email) || !password) {
      return res
        .status(400)
        .json({ error: "userName/email and password are required" });
    }

    const user = await User.findOne({
      $or: [{ userName: userName?.toLowerCase() }, { email }],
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

    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    return res.status(200).cookie("accessToken", accessToken, options).json({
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
    const options = {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
    };

    return res
      .status(200)
      .clearCookie("accessToken", options)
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
