const pool = require("./db");

// Safe query function
const safeQuery = async (text, params) => {
  try {
    return await pool.query(text, params);
  } catch (err) {
    console.error("Query error:", err);
    throw err; // pass it back to API route
  }
};

module.exports = safeQuery;
