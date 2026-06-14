import "dotenv/config";
import bcrypt from "bcryptjs";
import pool from "../config/database.js";

const schema = `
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
`;

const defaultContent = [
  // Hero slides
  { key: "slide.blueberry.name",  value: "Berry Pure" },
  { key: "slide.blueberry.desc",  value: "Fresh blueberries blended with almond milk, topped with chia seeds and toasted coconut flakes." },
  { key: "slide.blueberry.price", value: "$14" },
  { key: "slide.strawberry.name",  value: "Pink Bliss" },
  { key: "slide.strawberry.desc",  value: "Sun-ripened strawberries with banana, shredded coconut and a drizzle of raw honey." },
  { key: "slide.strawberry.price", value: "$15" },
  { key: "slide.chocolate.name",  value: "Cocoa Crush" },
  { key: "slide.chocolate.desc",  value: "Rich cacao smoothie base topped with sliced banana, roasted almonds and coconut flakes." },
  { key: "slide.chocolate.price", value: "$13" },
  { key: "slide.blackberry.name",  value: "Dark Berry" },
  { key: "slide.blackberry.desc",  value: "Wild blackberries with coconut cream, pine nuts, chia seeds and toasted almond slivers." },
  { key: "slide.blackberry.price", value: "$16" },
  // About section
  { key: "about.title",   value: "REAL FRUIT.\nREAL FLAVOUR." },
  { key: "about.body",    value: "Every bowl is built from scratch with premium whole ingredients. No fillers, no shortcuts — just pure smoothie goodness in every spoonful." },
  { key: "about.stat1",   value: "100%" },
  { key: "about.stat2",   value: "4" },
  { key: "about.stat3",   value: "0" },
  // Footer
  { key: "footer.brand",  value: "FRESHIFY" },
  { key: "footer.tagline",value: "Made with love and real blueberries." },
  { key: "footer.copy",   value: "© 2026 FRESHFRU. All rights reserved." },
];

async function init() {
  const client = await pool.connect();
  try {
    console.log("Connected to database. Running schema…");
    await client.query(schema);
    console.log("Schema applied.");

    // Seed default content (skip if already exists)
    for (const { key, value } of defaultContent) {
      await client.query(
        `INSERT INTO content (key, value) VALUES ($1, $2) ON CONFLICT (key) DO NOTHING`,
        [key, value]
      );
    }
    console.log("Default content seeded.");

    // Seed admin user from env (skip if already exists)
    const username = process.env.ADMIN_USERNAME || "admin";
    const password = process.env.ADMIN_PASSWORD || "freshfru2026";
    const hashed = await bcrypt.hash(password, 12);
    await client.query(
      `INSERT INTO users (username, password, role) VALUES ($1, $2, 'admin') ON CONFLICT (username) DO NOTHING`,
      [username, hashed]
    );
    console.log(`Admin user "${username}" ready.`);
  } catch (err) {
    console.error("Init failed:", err.message);
    process.exit(1);
  } finally {
    client.release();
    await pool.end();
  }
}

init();
