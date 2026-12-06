import mongoose, { Schema } from "mongoose";

const todoSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    completed: { type: Boolean, default: false },
  },
  { timestamps: true },
);

//copy-paste from chai-aur-backend...
export const Todo = mongoose.model("Todo", todoSchema);
