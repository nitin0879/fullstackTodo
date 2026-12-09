import express from "express";
import cors from "cors";
import router from "./routes/todo.routes.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({ origin: process.env.CORS_ORIGIN, credentials: true }));

app.use(express.json());
app.use(cookieParser());
app.use("/api/todos", router);
app.use("/api/auth", authRouter);

export default app;
