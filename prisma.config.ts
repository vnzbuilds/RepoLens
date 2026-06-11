import "dotenv/config";
import { defineConfig } from "prisma/config";

// Supabase: prisma CLI must use DIRECT_URL (port 5432).
// DATABASE_URL pooler (6543) does not support schema changes.
const migrationUrl = process.env["DIRECT_URL"];

if (!migrationUrl) {
  console.warn(
    "Warning: DIRECT_URL is not set. Prisma CLI commands require a direct Postgres URL.",
  );
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: migrationUrl ?? process.env["DATABASE_URL"],
  },
});
