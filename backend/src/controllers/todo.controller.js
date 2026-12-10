import mongoose from "mongoose";
import { Todo } from "../models/todo.model.js";

const findOwnedTodo = async (id, userId, res) => {
  if (!mongoose.isValidObjectId(id)) {
    res.status(400).json({ error: "Invalid ID" });
    return null;
  }

  const todo = await Todo.findById(id);

  if (!todo) {
    res.status(404).json({ error: "Not found" });
    return null;
  }

  if (todo.owner.toString() !== userId.toString()) {
    res.status(403).json({ error: "Forbidden" });
    return null;
  }

  return todo;
};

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

export const getTodoById = async (req, res) => {
  try {
    const todo = await findOwnedTodo(req.params.id, req.user._id, res);
    if (!todo) return;

    return res.status(200).json(todo);
  } catch (error) {
    return res.status(500).json({ error: error.message });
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

    const todo = await findOwnedTodo(req.params.id, req.user._id, res);
    if (!todo) return;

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
    const todo = await findOwnedTodo(req.params.id, req.user._id, res);
    if (!todo) return;

    await todo.deleteOne();

    return res.status(200).json(todo);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
