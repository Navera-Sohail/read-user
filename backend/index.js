import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
import { pool } from "./db.js";

const app = express();

app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  }),
);

app.get("/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, name, email FROM users ORDER BY id DESC",
    );
    res.json(result.rows);
    console.log("DATABASE_URL:", process.env.DATABASE_URL);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({
      connected: true,
      time: result.rows[0].now,
    });
  } catch (error) {
    res.status(500).json({
      connected: false,
      error: error.message,
    });
  }
});

console.log("DATABASE_URL:", process.env.DATABASE_URL);

const port = 8000;

app.listen(port, () => {
  console.log("server running at port 8000✅");
});
