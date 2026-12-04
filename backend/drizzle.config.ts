import "dotenv/config";
import { defineConfig } from "drizzle-kit";

// Drizzle Kit configuration — targets the Neon development branch only (D5).
// The connection strings come from backend/.env (server-side env, never a
// literal, never committed — D3). Migrations run against the UNPOOLED
// (direct) connection when available — Neon's guidance for DDL/migrations —
// falling back to DATABASE_URL. Migrations output to backend/db/migrations.
const url = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;

if (!url) {
  throw new Error(
    "DATABASE_URL is not set. Copy backend/.env.example to backend/.env " +
      "and fill in the development-branch connection strings.",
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
