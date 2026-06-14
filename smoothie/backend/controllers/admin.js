import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { Content } from "../models/Content.js";
import { query } from "../config/database.js";

// ── Password ──────────────────────────────────────────────────────────────────

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body ?? {};
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: "currentPassword and newPassword are required" });
  }
  try {
    const { rows } = await query("SELECT * FROM users WHERE id = $1", [req.user.id]);
    const user = rows[0];
    if (!user) return res.status(404).json({ error: "User not found" });

    const valid = await bcrypt.compare(currentPassword, user.password);
    if (!valid) return res.status(401).json({ error: "Current password is incorrect" });

    const hashed = await bcrypt.hash(newPassword, 12);
    await query("UPDATE users SET password = $1 WHERE id = $2", [hashed, req.user.id]);
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to change password" });
  }
}

// ── Users ────────────────────────────────────────────────────────────────────

export async function listUsers(req, res) {
  try {
    res.json(await User.list());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch users" });
  }
}

export async function createUser(req, res) {
  const { username, password, role = "user" } = req.body ?? {};
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required" });
  }
  try {
    const hashed = await bcrypt.hash(password, 12);
    const user = await User.create({ username, password: hashed, role });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === "23505") {
      return res.status(409).json({ error: "Username already exists" });
    }
    console.error(err);
    res.status(500).json({ error: "Failed to create user" });
  }
}

// ── Content ───────────────────────────────────────────────────────────────────

export async function listContent(req, res) {
  try {
    res.json(await Content.getAll());
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch content" });
  }
}

export async function upsertContent(req, res) {
  const { key, value } = req.body ?? {};
  if (!key || value === undefined) {
    return res.status(400).json({ error: "key and value are required" });
  }
  try {
    res.json(await Content.upsert(key, value));
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save content" });
  }
}

export async function deleteContent(req, res) {
  try {
    await Content.delete(req.params.key);
    res.status(204).end();
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to delete content" });
  }
}
