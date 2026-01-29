const express = require("express");
const router = express.Router();
const safeQuery = require("../config/query");

// Get all orders
router.get("/", async (req, res) => {
  try {
    const result = await safeQuery("SELECT * FROM orders", []);
    res.json(result.rows);
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single order
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await safeQuery("SELECT * FROM orders WHERE id=$1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Order not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add new order
router.post("/", async (req, res) => {
  const { product_id, quantity, user_id, status } = req.body;
  try {
    await safeQuery(
      "INSERT INTO orders (product_id, quantity, user_id, status) VALUES ($1, $2, $3, $4)",
      [product_id, quantity, user_id, status || "Pending"]
    );
    res.status(201).json({ message: "Order created" });
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update order
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { product_id, quantity, user_id, status } = req.body;
  try {
    await safeQuery(
      "UPDATE orders SET product_id=$1, quantity=$2, user_id=$3, status=$4 WHERE id=$5",
      [product_id, quantity, user_id, status, id]
    );
    res.json({ message: "Order updated" });
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete order
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await safeQuery("DELETE FROM orders WHERE id=$1", [id]);
    res.json({ message: "Order deleted" });
  } catch (err) {
    console.error("Orders error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
