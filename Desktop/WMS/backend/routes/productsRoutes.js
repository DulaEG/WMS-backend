const express = require("express");
const router = express.Router();
const safeQuery = require("../config/query");

// Get all products
router.get("/", async (req, res) => {
  try {
    const result = await safeQuery("SELECT * FROM products", []);
    res.json(result.rows);
  } catch (err) {
    console.error("Products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single product
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await safeQuery("SELECT * FROM products WHERE id=$1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Product not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Create product
router.post("/", async (req, res) => {
  const { name, price, stock } = req.body;
  try {
    await safeQuery(
      "INSERT INTO products (name, price, stock) VALUES ($1, $2, $3)",
      [name, price, stock]
    );
    res.status(201).json({ message: "Product created" });
  } catch (err) {
    console.error("Products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update product
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, price, stock } = req.body;
  try {
    await safeQuery(
      "UPDATE products SET name=$1, price=$2, stock=$3 WHERE id=$4",
      [name, price, stock, id]
    );
    res.json({ message: "Product updated" });
  } catch (err) {
    console.error("Products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete product
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await safeQuery("DELETE FROM products WHERE id=$1", [id]);
    res.json({ message: "Product deleted" });
  } catch (err) {
    console.error("Products error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
