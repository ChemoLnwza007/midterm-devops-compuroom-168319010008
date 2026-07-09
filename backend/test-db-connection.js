const { Pool } = require("pg");
require("dotenv").config();

console.log("Testing database connection...");
console.log("Config:", {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  database: process.env.DB_NAME,
});

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionTimeoutMillis: 5000,
});

pool.on('error', (err) => {
  console.error('Pool error:', err);
});

(async () => {
  try {
    console.log("Attempting to connect...");
    const result = await pool.query("SELECT NOW()");
    console.log("✅ Connection successful!");
    console.log("Current time from DB:", result.rows[0]);

    console.log("\nTesting items table...");
    const itemsResult = await pool.query("SELECT * FROM items");
    console.log("✅ Items query successful!");
    console.log("Items count:", itemsResult.rowCount);
    console.log("Items:", itemsResult.rows);

    process.exit(0);
  } catch (err) {
    console.error("❌ Error:", {
      message: err.message,
      code: err.code,
      errno: err.errno,
      syscall: err.syscall,
    });
    process.exit(1);
  }
})();
