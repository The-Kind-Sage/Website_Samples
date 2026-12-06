import "dotenv/config";
import express from "express";
import cors from "cors";
import bcrypt from "bcryptjs";

import authRoutes from "./routes/auth.js";
import adminRoutes from "./routes/admin.js";
import pool from "./config/database.js";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// ── Auto-seed on startup ──────────────────────────────────────────────────────
async function ensureSchema() {
  const client = await pool.connect();
  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS users (
        id         SERIAL PRIMARY KEY,
        username   VARCHAR(100) UNIQUE NOT NULL,
        password   TEXT NOT NULL,
        role       VARCHAR(20) NOT NULL DEFAULT 'user',
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
      CREATE TABLE IF NOT EXISTS content (
        id         SERIAL PRIMARY KEY,
        key        VARCHAR(100) UNIQUE NOT NULL,
        value      TEXT NOT NULL,
        updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const defaults = [
      ["slide.blueberry.name",   "Berry Pure"],
      ["slide.blueberry.desc",   "Fresh blueberries blended with almond milk, topped with chia seeds and toasted coconut flakes."],
      ["slide.blueberry.price",  "$14"],
      ["slide.strawberry.name",  "Pink Bliss"],
      ["slide.strawberry.desc",  "Sun-ripened strawberries with banana, shredded coconut and a drizzle of raw honey."],
      ["slide.strawberry.price", "$15"],
      ["slide.chocolate.name",   "Cocoa Crush"],
      ["slide.chocolate.desc",   "Rich cacao smoothie base topped with sliced banana, roasted almonds and coconut flakes."],
      ["slide.chocolate.price",  "$13"],
      ["slide.blackberry.name",  "Dark Berry"],
      ["slide.blackberry.desc",  "Wild blackberries with coconut cream, pine nuts, chia seeds and toasted almond slivers."],
      ["slide.blackberry.price", "$16"],
      ["about.title",    "REAL FRUIT.\nREAL FLAVOUR."],
      ["about.body",     "Every bowl is built from scratch with premium whole ingredients. No fillers, no shortcuts — just pure smoothie goodness in every spoonful."],
      ["about.stat1",    "100%"],
      ["about.stat2",    "4"],
      ["about.stat3",    "0"],
      ["footer.brand",   "FRESHIFY"],
      ["footer.tagline", "Made with love and real blueberries."],
      ["footer.copy",    "© 2026 FRESHFRU. All rights reserved."],
    ];
    for (const [key, value] of defaults) {
      await client.query(
        `INSERT INTO content (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`,
        [key, value]
      );
    }

    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "freshfru2026";
    const hashed = await bcrypt.hash(password, 12);
    await client.query(
      `INSERT INTO users (username, password, role) VALUES ($1, $2, 'admin') ON CONFLICT (username) DO NOTHING`,
      [username, hashed]
    );
    console.log("DB ready.");
  } finally {
    client.release();
  }
}

// ── Public routes ─────────────────────────────────────────────────────────────

app.get("/health", async (req, res) => {
  try {
    await pool.query("SELECT 1");
    res.json({ status: "ok", db: "connected" });
  } catch (err) {
    res.status(503).json({ status: "error", db: "disconnected", message: err.message });
  }
});

// Public: fetch all site content (used by the frontend)
app.get("/api/content", async (req, res) => {
  try {
    const { rows } = await pool.query("SELECT key, value FROM content ORDER BY key");
    const map = Object.fromEntries(rows.map((r) => [r.key, r.value]));
    res.json(map);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);

// ── Start ─────────────────────────────────────────────────────────────────────
ensureSchema()
  .then(() => {
    app.listen(PORT, () => console.log(`Server on port ${PORT}`));
  })
  .catch((err) => {
    console.error("Startup failed:", err);
    process.exit(1);
  });
