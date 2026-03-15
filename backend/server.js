import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, getDB } from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Connect to MongoDB
await connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Backend is running");
});

// Get categories
app.get("/categories", async (req, res) => {
  try {
    const db = getDB();
    const categories = await db.collection("categories").find().toArray();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get products with optional search & category filter
app.get("/products", async (req, res) => {
  try {
    const db = getDB();
    const { search, category } = req.query;
    let query = {};

    if (search) {
      query.$or = [
        { name: { $regex: search.trim(), $options: "i" } },
        { category: { $regex: search.trim(), $options: "i" } }
      ];
    }

    if (category) {
      query.category = { $regex: category.trim(), $options: "i" };
    }

    const products = await db.collection("Products").find(query).toArray();
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});