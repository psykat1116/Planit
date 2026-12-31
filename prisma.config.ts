import { existsSync } from "node:fs";
import { defineConfig } from "prisma/config";

// Prisma does not read env files by itself. Values that are already set win.
for (const file of [".env.local", ".env"]) {
  if (existsSync(file)) process.loadEnvFile(file);
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    // Not needed by `prisma generate`, so installs work without it.
    url: process.env.DATABASE_URL ?? "",
  },
});
