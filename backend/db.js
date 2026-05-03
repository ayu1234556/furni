import { MongoClient } from "mongodb";

let db = null;
let client = null;

export const connectDB = async () => {
  try {
    if (db) {
      console.log("⚡ MongoDB already connected");
      return db;
    }

    client = new MongoClient(process.env.MONGO_URI);

    await client.connect();

    db = client.db("FurnitureStore");

    console.log("✅ MongoDB Connected Successfully");

    return db;

  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error);
    process.exit(1);
  }
};

export const getDB = () => {
  if (!db) {
    throw new Error("❌ DB not connected. Call connectDB first.");
  }
  return db;
};