import { pool } from "../config/db.js";

// Create user
export const createUser = async (name, email, password) => {
  const [result] = await pool.query(
    "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
    [name, email, password]
  );
  return { id: result.insertId, name, email };
};

// Get all users (public fields)
export const getAllUsers = async () => {
  const [rows] = await pool.query("SELECT id, name, email, created_at FROM users");
  return rows;
};

// Get user by ID
export const getUserById = async (id) => {
  const [rows] = await pool.query("SELECT id, name, email, created_at FROM users WHERE id = ?", [id]);
  return rows[0];
};

// Get user by Email (includes password for auth)
export const getUserByEmail = async (email) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ?", [email]);
  return rows[0];
};

// Update user
export const updateUser = async (id, name, email) => {
  const [result] = await pool.query(
    "UPDATE users SET name = ?, email = ? WHERE id = ?",
    [name, email, id]
  );
  return result.affectedRows > 0;
};

// Delete user
export const deleteUser = async (id) => {
  const [result] = await pool.query("DELETE FROM users WHERE id = ?", [id]);
  return result.affectedRows > 0;
};
