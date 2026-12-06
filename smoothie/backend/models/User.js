import { query } from "../config/database.js";

export const User = {
  async findByUsername(username) {
    const { rows } = await query("SELECT * FROM users WHERE username = $1", [username]);
    return rows[0] ?? null;
  },

  async findById(id) {
    const { rows } = await query("SELECT id, username, role, created_at FROM users WHERE id = $1", [id]);
    return rows[0] ?? null;
  },

  async create({ username, password, role = "user" }) {
    const { rows } = await query(
      "INSERT INTO users (username, password, role) VALUES ($1, $2, $3) RETURNING id, username, role, created_at",
      [username, password, role]
    );
    return rows[0];
  },

  async list() {
    const { rows } = await query("SELECT id, username, role, created_at FROM users ORDER BY created_at DESC", []);
    return rows;
  },
};
