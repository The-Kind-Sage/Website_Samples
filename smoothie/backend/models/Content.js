import { query } from "../config/database.js";

export const Content = {
  async getAll() {
    const { rows } = await query("SELECT * FROM content ORDER BY key", []);
    return rows;
  },

  async getByKey(key) {
    const { rows } = await query("SELECT * FROM content WHERE key = $1", [key]);
    return rows[0] ?? null;
  },

  async upsert(key, value) {
    const { rows } = await query(
      `INSERT INTO content (key, value, updated_at)
       VALUES ($1, $2, NOW())
       ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
       RETURNING *`,
      [key, value]
    );
    return rows[0];
  },

  async delete(key) {
    await query("DELETE FROM content WHERE key = $1", [key]);
  },
};
