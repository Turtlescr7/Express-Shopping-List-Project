// app.js
const express = require("express");
const app = express();
const itemRoutes = require("./routes/items");

// Middleware
app.use(express.json()); // for parsing JSON bodies

// Routes
app.use("/items", itemRoutes);

// 404 handler
app.use((req, res, next) => {
  return res.status(404).json({ error: "Not Found" });
});

// Generic error handler
app.use((err, req, res, next) => {
  let status = err.status || 500;
  return res.status(status).json({ error: err.message });
});

module.exports = app;
