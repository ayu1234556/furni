import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB, getDB } from "./db.js";
import path from "path";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

// ✅ FIXED BASE URL
const BASE_URL = process.env.BASE_URL || "http://localhost:5000";

// middleware
app.use(cors());
app.use(express.json());

// ✅ serve uploads folder correctly
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// connect DB
await connectDB();

// test route
app.get("/", (req, res) => {
  res.send("🚀 Backend is running");
});


// ================= CATEGORIES =================
app.get("/categories", async (req, res) => {
  try {
    const db = getDB();
    const categories = await db.collection("categories").find().toArray();

    const updatedCategories = categories.map((cat) => {
      let imageUrl = "https://via.placeholder.com/300";

      if (cat.image) {
        if (cat.image.startsWith("http")) {
          imageUrl = cat.image;
        } else {
          imageUrl = `${BASE_URL}${cat.image}`;
        }
      }

      return {
        ...cat,
        image: imageUrl,
      };
    });

    res.json(updatedCategories);

  } catch (err) {
    console.error("❌ Category Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// ================= PRODUCTS =================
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
      let imageUrl = "https://via.placeholder.com/300";

      // ✅ images array
      if (item.images && item.images.length > 0) {
        if (item.images[0].startsWith("http")) {
          imageUrl = item.images[0];
        } else {
          imageUrl = `${BASE_URL}${item.images[0]}`;
        }
      }
      // ✅ fallback single image
      else if (item.image) {
        if (item.image.startsWith("http")) {
          imageUrl = item.image;
        } else {
          imageUrl = `${BASE_URL}${item.image}`;
        }
      }

      return {
        ...item,
        image: imageUrl,
      };
    });

    res.json(updatedProducts);

  } catch (err) {
    console.error("❌ Product Error:", err);
    res.status(500).json({ error: err.message });
  }
});


// start server
app.listen(port, () => {
  console.log(`🔥 Server running at http://localhost:${port}`);
});   