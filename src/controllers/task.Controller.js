import Task from "../models/Task.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../middleware/asyncHandler.js";

// GET /api/tasks
export const getTasks = asyncHandler(async (req, res) => {
  const tasks = await Task.find({ user: req.query.userId }); 
  res.json({ success: true, data: tasks });
});

// POST /api/tasks
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, user } = req.body;

  if (!title || !user) {
    throw new ApiError(400, "title and user are required"); 
  }

  const task = await Task.create({ title, description, user });
  res.status(201).json({ success: true, data: task });
});

// PATCH /api/tasks/:id
export const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
    new: true, 
    runValidators: true,
  });

  if (!task) throw new ApiError(404, "Task not found");
  res.json({ success: true, data: task });
});

// DELETE /api/tasks/:id
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) throw new ApiError(404, "Task not found");
  res.json({ success: true, message: "Task deleted" });
});
