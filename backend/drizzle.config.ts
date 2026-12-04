import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Drizzle Kit configuration — targets the Neon development branch only (D5).
// The connection string comes from backend/.env (server-side env, never a
// literal, never committed — D3). Migrations output to backend/db/migrations.
const url = process.env.DATABASE_URL;

if (!url) {
  throw new Error(
    "DATABASE_URL is not set. Copy backend/.env.example to backend/.env " +
      "and fill in the development-branch connection string.",
  );
}

export default defineConfig({
  schema: "./db/schema",
  out: "./db/migrations",
  dialect: "postgresql",
  dbCredentials: { url },
  strict: true,
  verbose: true,
});
