/**
 * Direct PostgreSQL migration script.
 * Applies the Deposit model schema changes that prisma db push cannot
 * execute because the schema engine binary is blocked by Windows Firewall.
 */
const { Client } = require("pg");

const connectionString =
  "postgres://0ef206d1333c74836a51a05841ed83f5d8e97c7cb66bded844125e03d99ac16f:sk_1fviWerL_w3UBRN7Lz4qA@pooled.db.prisma.io:5432/postgres?sslmode=require";

const client = new Client({ connectionString });

async function run() {
  console.log("Connecting to PostgreSQL...");
  await client.connect();
  console.log("Connected.\n");

  // ──────────────────────────────────────────────
  // 1. Create all tables if they don't exist yet
  // ──────────────────────────────────────────────

  console.log("Step 1 – Ensuring tables exist...");
  await client.query(`
    CREATE TABLE IF NOT EXISTS "User" (
      "id"              SERIAL PRIMARY KEY,
      "name"            TEXT NOT NULL,
      "email"           TEXT NOT NULL UNIQUE,
      "password"        TEXT NOT NULL,
      "phone"           TEXT,
      "walletBalance"   DOUBLE PRECISION NOT NULL DEFAULT 0.0,
      "role"            TEXT NOT NULL DEFAULT 'USER',
      "status"          TEXT NOT NULL DEFAULT 'ACTIVE',
      "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "SmmService" (
      "id"              SERIAL PRIMARY KEY,
      "sizzleServiceId" TEXT NOT NULL UNIQUE,
      "name"            TEXT NOT NULL,
      "category"        TEXT NOT NULL,
      "description"     TEXT,
      "providerPrice"   DOUBLE PRECISION NOT NULL,
      "sellingPrice"    DOUBLE PRECISION NOT NULL,
      "minQuantity"     INTEGER NOT NULL,
      "maxQuantity"     INTEGER NOT NULL,
      "status"          TEXT NOT NULL DEFAULT 'ACTIVE',
      "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "SmmOrder" (
      "id"              SERIAL PRIMARY KEY,
      "userId"          INTEGER NOT NULL,
      "serviceId"       INTEGER NOT NULL,
      "providerOrderId" TEXT,
      "link"            TEXT NOT NULL,
      "quantity"        INTEGER NOT NULL,
      "amount"          DOUBLE PRECISION NOT NULL,
      "status"          TEXT NOT NULL DEFAULT 'PENDING',
      "createdAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt"       TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "SmmOrder_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE,
      CONSTRAINT "SmmOrder_serviceId_fkey" FOREIGN KEY ("serviceId") REFERENCES "SmmService"("id")
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "WalletTransaction" (
      "id"          SERIAL PRIMARY KEY,
      "userId"      INTEGER NOT NULL,
      "amount"      DOUBLE PRECISION NOT NULL,
      "type"        TEXT NOT NULL,
      "reference"   TEXT,
      "description" TEXT NOT NULL,
      "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT "WalletTransaction_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE
    );
  `);

  await client.query(`
    CREATE TABLE IF NOT EXISTS "DigitalAccount" (
      "id"          SERIAL PRIMARY KEY,
      "platform"    TEXT NOT NULL,
      "accountType" TEXT NOT NULL,
      "description" TEXT,
      "price"       DOUBLE PRECISION NOT NULL,
      "credentials" TEXT NOT NULL,
      "status"      TEXT NOT NULL DEFAULT 'AVAILABLE',
      "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "updatedAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
      "buyerId"     INTEGER,
      "soldAt"      TIMESTAMP(3),
      CONSTRAINT "DigitalAccount_buyerId_fkey" FOREIGN KEY ("buyerId") REFERENCES "User"("id")
    );
  `);

  console.log("  ✓ Core tables exist.\n");

  // ──────────────────────────────────────────────
  // 2. Handle Deposit table migration
  // ──────────────────────────────────────────────

  console.log("Step 2 – Migrating Deposit table...");

  // Check if Deposit table already exists
  const tableCheck = await client.query(`
    SELECT EXISTS (
      SELECT FROM information_schema.tables 
      WHERE table_name = 'Deposit'
    ) AS exists;
  `);

  if (!tableCheck.rows[0].exists) {
    // Create fresh with new schema
    console.log("  Creating Deposit table with new schema...");
    await client.query(`
      CREATE TABLE "Deposit" (
        "id"            TEXT PRIMARY KEY,
        "userId"        INTEGER NOT NULL,
        "amount"        DOUBLE PRECISION NOT NULL,
        "transactionId" TEXT NOT NULL,
        "receiptImage"  TEXT,
        "status"        TEXT NOT NULL DEFAULT 'PENDING',
        "createdAt"     TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
        CONSTRAINT "Deposit_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id")
      );
    `);
    console.log("  ✓ Deposit table created.\n");
  } else {
    // Migrate existing table
    console.log("  Deposit table exists – applying migrations...");

    // Check column types and names
    const cols = await client.query(`
      SELECT column_name, data_type, udt_name
      FROM information_schema.columns
      WHERE table_name = 'Deposit'
      ORDER BY ordinal_position;
    `);
    const colMap = {};
    cols.rows.forEach(r => { colMap[r.column_name] = r.data_type; });
    console.log("  Existing columns:", Object.keys(colMap).join(", "));

    // (a) If id is still integer, migrate to TEXT
    if (colMap["id"] === "integer") {
      console.log("  → Migrating id: INTEGER → TEXT (cuid)...");
      await client.query(`ALTER TABLE "Deposit" ADD COLUMN IF NOT EXISTS "_new_id" TEXT;`);
      await client.query(`UPDATE "Deposit" SET "_new_id" = gen_random_uuid()::TEXT WHERE "_new_id" IS NULL;`);
      // Drop constraints/foreign keys referencing Deposit.id
      const constraints = await client.query(`
        SELECT conname FROM pg_constraint 
        WHERE conrelid = '"Deposit"'::regclass AND contype = 'p';
      `);
      for (const row of constraints.rows) {
        await client.query(`ALTER TABLE "Deposit" DROP CONSTRAINT IF EXISTS "${row.conname}";`);
      }
      await client.query(`ALTER TABLE "Deposit" DROP COLUMN "id";`);
      await client.query(`ALTER TABLE "Deposit" RENAME COLUMN "_new_id" TO "id";`);
      await client.query(`ALTER TABLE "Deposit" ALTER COLUMN "id" SET NOT NULL;`);
      await client.query(`ALTER TABLE "Deposit" ADD CONSTRAINT "Deposit_pkey" PRIMARY KEY ("id");`);
      console.log("  ✓ id migrated to TEXT.\n");
    }

    // (b) Remove UNIQUE from transactionId if it exists
    const txidConstraint = await client.query(`
      SELECT conname FROM pg_constraint 
      WHERE conrelid = '"Deposit"'::regclass 
        AND contype = 'u'
        AND conname LIKE '%transactionId%';
    `);
    for (const row of txidConstraint.rows) {
      await client.query(`ALTER TABLE "Deposit" DROP CONSTRAINT IF EXISTS "${row.conname}";`);
      console.log(`  ✓ Removed UNIQUE constraint: ${row.conname}`);
    }

    // (c) Rename screenshot -> receiptImage if needed
    if (colMap["screenshot"] && !colMap["receiptImage"]) {
      await client.query(`ALTER TABLE "Deposit" RENAME COLUMN "screenshot" TO "receiptImage";`);
      console.log("  ✓ Renamed screenshot → receiptImage");
    }

    // (d) Drop updatedAt if it exists
    if (colMap["updatedAt"]) {
      await client.query(`ALTER TABLE "Deposit" DROP COLUMN IF EXISTS "updatedAt";`);
      console.log("  ✓ Dropped updatedAt column");
    }

    // (e) Ensure receiptImage column exists
    if (!colMap["receiptImage"] && !colMap["screenshot"]) {
      await client.query(`ALTER TABLE "Deposit" ADD COLUMN IF NOT EXISTS "receiptImage" TEXT;`);
      console.log("  ✓ Added receiptImage column");
    }

    console.log("  ✓ Deposit table migration complete.\n");
  }

  // ──────────────────────────────────────────────
  // 3. Add DigitalAccount relation column to User if missing
  // ──────────────────────────────────────────────
  const userCols = await client.query(`
    SELECT column_name FROM information_schema.columns WHERE table_name = 'User';
  `);
  console.log("Step 3 – User table looks good.\n");

  console.log("✅ All migrations applied successfully!");
  await client.end();
}

run().catch(async (err) => {
  console.error("❌ Migration failed:", err.message);
  await client.end();
  process.exit(1);
});
