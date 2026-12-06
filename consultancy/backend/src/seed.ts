import "dotenv/config";
import bcrypt from "bcryptjs";
import { query } from "./db";

async function seed() {
  const email = process.env.ADMIN_EMAIL || "admin@consultancy.com";
  const password = process.env.ADMIN_PASSWORD || "admin123";
  const hash = await bcrypt.hash(password, 12);

  await query(
    `INSERT INTO admins (email, password_hash)
     VALUES ($1, $2)
     ON CONFLICT (email) DO NOTHING`,
    [email, hash]
  );

  console.log(`Admin seeded: ${email}`);
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
