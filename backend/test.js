const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

app.get("/api/items", (req, res) => {
  console.log("Items route called!");
  res.json([{ id: 1, name: "Test" }]);
});

const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
});

// Keep server alive
setTimeout(() => {}, 1000 * 60 * 60);
