import bcrypt from "bcryptjs";
import * as UserModel from "../models/userModel.js";
import { generateToken } from "../utils/token.js";

// Register
export const registerUser = async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: "name, email and password are required" });
  }

  try {
    const existing = await UserModel.getUserByEmail(email);
    if (existing) return res.status(400).json({ message: "Email already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await UserModel.createUser(name, email, hashedPassword);

    res.status(201).json({
      success: true,
      data: newUser,
      // token: generateToken(newUser.id)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// Login
export const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "email and password are required" });
  }

  try {
    const user = await UserModel.getUserByEmail(email);
    if (!user) return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: "Invalid email or password" });

    res.json({
      success: true,
      // data: { id: user.id, name: user.name, email: user.email },
      token: generateToken(user.id)
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};



// CRUD
export const listUsers = async (req, res) => {
  try {
    const users = await UserModel.getAllUsers();
    res.json({ success: true, data: users });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await UserModel.getUserById(req.params.id);
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const editUser = async (req, res) => {
  const { name, email } = req.body;
  try {
    const updated = await UserModel.updateUser(req.params.id, name, email);
    if (!updated) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, message: "User updated successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

export const removeUser = async (req, res) => {
  try {
    const deleted = await UserModel.deleteUser(req.params.id);
    if (!deleted) return res.status(404).json({ message: "User not found" });
    res.json({ success: true, message: "User deleted successfully" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
