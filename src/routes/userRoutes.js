import express from "express";
import {
  registerUser,
  loginUser,
  listUsers,
  getUser,
  editUser,
  removeUser
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// Public Routes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Routes
router.get("/", protect, listUsers);
router.get("/:id", protect, getUser);
router.put("/:id", protect, editUser);
router.delete("/:id", protect, removeUser);

export default router;
