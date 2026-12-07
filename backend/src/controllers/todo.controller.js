import mongoose from "mongoose";
import { Todo } from "../models/todo.model.js";

export const getTodos = async (_, res) => {
  try {
    const sortedTodo = await Todo.find().sort({ _id: -1 });
    res.status(200).json(sortedTodo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title } = req.body || {};
    if (typeof title !== "string" || !title?.trim())
      return res.status(400).json({ error: "Title is required" });
    const newTodo = await Todo.create({ title: title.trim() });
    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { title, done } = req.body || {};

    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const updates = {};

    if (title !== undefined) {
      if (typeof title !== "string" || !title.trim()) {
        return res.status(400).json({ error: "Invalid title" });
      }
      updates.title = title.trim();
    }

    if (done !== undefined) {
      if (typeof done !== "boolean") {
        return res.status(400).json({ error: "Invalid done value" });
      }
      updates.done = done;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!updatedTodo) {
      return res.status(404).json({ error: "Not found" });
    }

    return res.status(200).json(updatedTodo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const deleteTodo = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ error: "Invalid ID" });
    }

    const deleteTitle = await Todo.findByIdAndDelete(req.params.id);

    if (!deleteTitle) {
      return res.status(404).json({ error: "Not found" });
    }
    return res.status(200).json(deleteTitle);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
