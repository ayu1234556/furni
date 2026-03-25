import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, getDB } from "./db.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//  DB connect
await connectDB();

//  Test
app.get("/", (req, res) => {
  res.send("🚀 Backend is running");
});

//  Categories
app.get("/categories", async (req, res) => {
  try {
    const db = getDB();
    const categories = await db.collection("categories").find().toArray();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  PRODUCTS 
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

    
    const updatedProducts = products.map((item) => {
      let imageUrl = "";

      // if 
      if (item.image && item.image.startsWith("http")) {
        imageUrl = item.image;
      }
      
      else if (item.image) {
        imageUrl = `http://localhost:${port}/${item.image}`;
      }
      
      else if (item.images && item.images.length > 0) {
        imageUrl = `http://localhost:${port}${item.images[0]}`;
      }
      //  fallback
      else {
        imageUrl = "https://via.placeholder.com/300";
      }

      return {
        ...item,
        image: imageUrl,
      };
    });

    res.json(updatedProducts);

  } catch (err) {
    console.error("❌ Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// server
app.listen(port, () => {
  console.log(`🔥 Server running at http://localhost:${port}`);
});