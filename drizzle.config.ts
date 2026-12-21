import { defineConfig } from "drizzle-kit";

// drizzle-kit does not load .env.local by itself (Next.js does, drizzle-kit doesn't).
try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local (or older Node): fall back to variables already in the environment.
}

export default defineConfig({
  schema: "./src/lib/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL ?? "",
  },
});