import "server-only";
import { PrismaClient } from "@prisma/client";

// Declare global object for Prisma singleton in development
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

// Instantiate PrismaClient
export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
