// routes/items.js
const express = require("express");
const router = new express.Router();
let items = require("../fakeDb");

// GET /items - list all items
router.get("/", (req, res) => {
  return res.json(items);
});

// POST /items - add new item
router.post("/", (req, res) => {
  const { name, price } = req.body;
  if (!name || price === undefined) {
    return res.status(400).json({ error: "Name and price required" });
  }
  const newItem = { name, price };
  items.push(newItem);
  return res.status(201).json({ added: newItem });
});

// GET /items/:name - get single item
router.get("/:name", (req, res) => {
  const foundItem = items.find((i) => i.name === req.params.name);
  if (!foundItem) return res.status(404).json({ error: "Item not found" });
  return res.json(foundItem);
});

// PATCH /items/:name - update item
router.patch("/:name", (req, res) => {
  const foundItem = items.find((i) => i.name === req.params.name);
  if (!foundItem) return res.status(404).json({ error: "Item not found" });

  foundItem.name = req.body.name || foundItem.name;
  foundItem.price =
    req.body.price !== undefined ? req.body.price : foundItem.price;

  return res.json({ updated: foundItem });
});

// DELETE /items/:name - delete item
router.delete("/:name", (req, res) => {
  const itemIndex = items.findIndex((i) => i.name === req.params.name);
  if (itemIndex === -1)
    return res.status(404).json({ error: "Item not found" });

  items.splice(itemIndex, 1);
  return res.json({ message: "Deleted" });
});

module.exports = router;
