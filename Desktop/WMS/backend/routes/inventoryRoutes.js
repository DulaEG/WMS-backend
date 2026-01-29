const express = require("express");
const router = express.Router();
const safeQuery = require("../config/query");

// Get all inventory items
router.get("/", async (req, res) => {
  try {
    const result = await safeQuery("SELECT * FROM inventory", []);
    res.json(result.rows);
  } catch (err) {
    console.error("Inventory error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get single inventory item
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await safeQuery("SELECT * FROM inventory WHERE id=$1", [id]);
    if (result.rows.length === 0) return res.status(404).json({ message: "Inventory item not found" });
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Inventory error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Add inventory item
router.post("/", async (req, res) => {
  const { name, quantity, product_id } = req.body;
  try {
    await safeQuery(
      "INSERT INTO inventory (name, quantity, product_id) VALUES ($1, $2, $3)",
      [name, quantity, product_id]
    );
    res.status(201).json({ message: "Inventory item added" });
  } catch (err) {
    console.error("Inventory error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update inventory item
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { name, quantity, product_id } = req.body;
  try {
    await safeQuery(
      "UPDATE inventory SET name=$1, quantity=$2, product_id=$3 WHERE id=$4",
      [name, quantity, product_id, id]
    );
    res.json({ message: "Inventory item updated" });
  } catch (err) {
    console.error("Inventory error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete inventory item
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    await safeQuery("DELETE FROM inventory WHERE id=$1", [id]);
    res.json({ message: "Inventory item deleted" });
  } catch (err) {
    console.error("Inventory error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
