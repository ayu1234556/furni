const express = require("express");
const router = express.Router();
const Category = require("../models/Category"); // Make sure Category model exists

router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;