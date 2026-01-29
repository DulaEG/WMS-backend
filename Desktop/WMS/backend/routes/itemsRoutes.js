const express = require("express");
const router = express.Router();
const safeQuery = require("../config/query");
const { protect } = require("../middleware/auth");

// Get all items
router.get("/", protect, async (req, res) => {
  try {
    const result = await safeQuery("SELECT * FROM items");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single item
router.get("/:id", protect, async (req, res) => {
  try {
    const result = await safeQuery("SELECT * FROM items WHERE id=$1", [req.params.id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Item not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Create new item
router.post("/", protect, async (req, res) => {
  const { name, sku, description } = req.body;
  try {
    await safeQuery(
      "INSERT INTO items (name, sku, description) VALUES ($1, $2, $3)",
      [name, sku, description]
    );
    res.status(201).json({ message: "Item created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update item
router.put("/:id", protect, async (req, res) => {
  const { name, sku, description } = req.body;
  try {
    await safeQuery(
      "UPDATE items SET name=$1, sku=$2, description=$3 WHERE id=$4",
      [name, sku, description, req.params.id]
    );
    res.json({ message: "Item updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete item
router.delete("/:id", protect, async (req, res) => {
  try {
    await safeQuery("DELETE FROM items WHERE id=$1", [req.params.id]);
    res.json({ message: "Item deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
