const pool = require("./db");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

console.error("=== SERVER STARTING ===");

const app = express();

app.use(cors());
app.use(express.json());

// Debug middleware
app.use((req, res, next) => {
  console.error(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

app.get("/", (req, res) => {
  res.send("Backend is running");
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
  });
});

const PORT = process.env.PORT || 3000;

app.get("/api/items", async (req, res) => {
  try {
    console.error("[/api/items] Attempting to query database...");
    console.error("[/api/items] Pool config:", {
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      database: process.env.DB_NAME
    });
    
    const result = await pool.query(
      "SELECT * FROM items ORDER BY id ASC"
    );
    console.error("[/api/items] Query successful, rows:", result.rowCount);
    res.json(result.rows);
  } catch (err) {
    console.error("[/api/items] Error:", {
      message: err.message,
      code: err.code,
      detail: err.detail,
      errno: err.errno
    });
    res.status(500).json({ error: "Internal Server Error", details: err.message });
  }
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Database connection failed" });
  }
});
app.post("/api/items", async (req, res) => {
  try {
    const { name, description } = req.body;

    const result = await pool.query(
      "INSERT INTO items(name, description) VALUES($1,$2) RETURNING *",
      [name, description]
    );

    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

app.get("/api/items/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM items WHERE id=$1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Item not found"
      });
    }

    res.json(result.rows[0]);

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Internal Server Error"
    });
  }
});


app.put("/api/items/:id", async (req, res) => {

  try {

    const { name, description } = req.body;

    const result = await pool.query(
      `UPDATE items
       SET name=$1,
           description=$2
       WHERE id=$3
       RETURNING *`,
      [name, description, req.params.id]
    );

    if(result.rows.length===0){
      return res.status(404).json({
        message:"Item not found"
      });
    }

    res.json(result.rows[0]);

  } catch(err){

    console.error(err);

    res.status(500).json({
      error:"Internal Server Error"
    });

  }

});


app.delete("/api/items/:id", async (req, res) => {

  try{

    const result = await pool.query(
      "DELETE FROM items WHERE id=$1 RETURNING *",
      [req.params.id]
    );

    if(result.rows.length===0){

      return res.status(404).json({
        message:"Item not found"
      });

    }

    res.json({
      message:"Deleted successfully"
    });

  }catch(err){

    console.error(err);

    res.status(500).json({
      error:"Internal Server Error"
    });

  }

});

// Global error handler
app.use((err, req, res, next) => {
  console.error("=== GLOBAL ERROR ===", err);
  res.status(500).json({ error: "Internal Server Error", message: err.message });
});

app.listen(PORT, () => {
  console.error(`Server running on port ${PORT}`);
});

// Keep server alive
setInterval(() => {}, 1000);