import "dotenv/config";
import { defineConfig } from "prisma/config";

// Supabase: use DIRECT_URL for migrations/db push (port 5432).
// Falls back to DATABASE_URL for non-Supabase Postgres providers.
const migrationUrl =
  process.env["DIRECT_URL"] ?? process.env["DATABASE_URL"];

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: migrationUrl,
  },
});
