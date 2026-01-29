const { Pool } = require("pg");

// Setup PostgreSQL connection
const pool = new Pool({
  user: "postgres",        // your PostgreSQL username
  host: "localhost",
  database: "wms_db",      // your database name
  password: "Dul234#", // replace with your PostgreSQL password
  port: 5432,
});

// Event listeners for the pool
pool.on("connect", () => {
  console.log("Connected to PostgreSQL");
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle PostgreSQL client", err);
  process.exit(-1); // optional: exit app if something goes very wrong
});

// Function to test connection
const testConnection = async () => {
  try {
    const res = await pool.query("SELECT NOW()");
    console.log("DB connected at:", res.rows[0]);
  } catch (err) {
    console.error("DB connection failed, retrying in 5 seconds...", err);
    setTimeout(testConnection, 5000); // retry in 5 seconds
  }
};

// Test connection immediately
testConnection();

module.exports = pool;
