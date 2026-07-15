import "server-only";
import { PrismaClient } from "../generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

// Global singleton for Prisma in development (prevents hot-reload leaks)
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

function createPrismaClient(): PrismaClient {
  // Use the pg Pool with the pooled connection string.
  // pg is pure Node.js — no Rust binary, no firewall issues.
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL!,
  });

  // PrismaPg adapter bridges Prisma 7's TypeScript query compiler to pg
  const adapter = new PrismaPg(pool);

  return new PrismaClient({ adapter });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
