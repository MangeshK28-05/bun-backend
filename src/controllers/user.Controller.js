
import User from "../models/User.js";
import ApiError from "../utils/ApiError.js";
import asyncHandler from "../middleware/asyncHandler.js";

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select("-password");
  res.json({ success: true, data: users });
});

export const getUserById = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");

  if (!user) throw new ApiError(404, "User not found");

  res.json({ success: true, data: user });
});

export const createUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    throw new ApiError(409, "Email already registered");
  }

  const hashedPassword = await Bun.password.hash(password);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const safeUser = await User.findById(user._id).select("-password");

  res.status(201).json({
    success: true,
    data: safeUser,
  });
});

export const updateUser = asyncHandler(async (req, res) => {
  const updates = { ...req.body };

  delete updates.password;

  const user = await User.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!user) throw new ApiError(404, "User not found");

  res.json({ success: true, data: user });
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) throw new ApiError(404, "User not found");

  res.json({
    success: true,
    message: "User deleted",
  });
});
