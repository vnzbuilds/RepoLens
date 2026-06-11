if (!process.env.DIRECT_URL) {
  console.error(`
❌ Vercel build failed: DIRECT_URL is not set.

Supabase requires two connection strings:
  DATABASE_URL  → Transaction pooler (port 6543, ?pgbouncer=true) for runtime
  DIRECT_URL    → Direct connection (port 5432) for migrations

Add DIRECT_URL in Vercel → Settings → Environment Variables
Get it from Supabase → Settings → Database → Connect → Direct connection
`);
  process.exit(1);
}

if (process.env.DIRECT_URL.includes(":6543")) {
  console.error(`
❌ DIRECT_URL must use port 5432 (direct connection), not 6543 (pooler).
`);
  process.exit(1);
}

console.log("✓ DIRECT_URL is set for Prisma migrations");
