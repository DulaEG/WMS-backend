const express = require("express");
const authRoutes = require("./routes/authRoutes");        // Auth routes
const productsRoutes = require("./routes/productsRoutes");
const itemsRoutes = require("./routes/itemsRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");
const ordersRoutes = require("./routes/ordersRoutes");

const pool = require("./config/db");                     // PostgreSQL pool
const { protect } = require("./middleware/auth");        // JWT middleware
const { authorizeRoles } = require("./middleware/roles"); // optional for Admin routes

const app = express();

// Parse JSON requests
app.use(express.json());

// Public routes
app.use("/api/auth", authRoutes);

// Protected routes
app.use("/api/products", protect, productsRoutes);
app.use("/api/items", protect, itemsRoutes);
app.use("/api/inventory", protect, inventoryRoutes);
app.use("/api/orders", protect, ordersRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("WMS Backend is running");
});

// Protected test route
app.get("/api/protected", protect, (req, res) => {
  res.json({ message: "This is a protected route", user: req.user });
});

// Test DB connection
pool.query("SELECT NOW()", (err, result) => {
  if (err) {
    console.log("DB error", err);
  } else {
    console.log("DB connected at:", result.rows[0]);
  }
});

// Start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});
