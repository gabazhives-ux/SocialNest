const { Client } = require('pg');

const connectionString = "postgres://0ef206d1333c74836a51a05841ed83f5d8e97c7cb66bded844125e03d99ac16f:sk_1fviWerL_w3UBRN7Lz4qA@pooled.db.prisma.io:5432/postgres?sslmode=require";

const client = new Client({
  connectionString: connectionString,
});

async function main() {
  console.log("Connecting to database...");
  try {
    await client.connect();
    console.log("Connected successfully!");
    const res = await client.query('SELECT NOW()');
    console.log("Query response:", res.rows[0]);
  } catch (err) {
    console.error("Connection failed:", err);
  } finally {
    await client.end();
  }
}

main();
