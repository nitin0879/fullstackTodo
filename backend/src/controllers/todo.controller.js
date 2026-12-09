import mongoose from "mongoose";
import { Todo } from "../models/todo.model.js";

export const getTodos = async (req, res) => {
  try {
    const sortedTodo = await Todo.find({ owner: req.user._id }).sort({
      _id: -1,
    });
    res.status(200).json(sortedTodo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const createTodo = async (req, res) => {
  try {
    const { title, notes } = req.body || {};

    if (typeof title !== "string" || !title?.trim()) {
      return res.status(400).json({ error: "Title is required" });
    }

    if (notes !== undefined && typeof notes !== "string") {
      return res.status(400).json({ error: "Invalid notes value" });
    }

    const newTodo = await Todo.create({
      title: title.trim(),
      notes: notes !== undefined ? notes.trim() : "",
      owner: req.user._id,
    });

    res.status(201).json(newTodo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateTodo = async (req, res) => {
  try {
    const { title, done, notes } = req.body || {};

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

    if (notes !== undefined) {
      if (typeof notes !== "string") {
        return res.status(400).json({ error: "Invalid notes value" });
      }
      updates.notes = notes.trim();
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No fields to update" });
    }

    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: "Not found" });
    }

    if (todo.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    const updatedTodo = await Todo.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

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

    const todo = await Todo.findById(req.params.id);

    if (!todo) {
      return res.status(404).json({ error: "Not found" });
    }

    if (todo.owner.toString() !== req.user._id.toString()) {
      return res.status(403).json({ error: "Forbidden" });
    }

    await todo.deleteOne();

    return res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
