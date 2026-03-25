const express = require("express");
const router = express.Router();
const Product = require("../models/Product"); 

// Search and filter 
router.get("/", async (req, res) => {
  try {
    const { search, category } = req.query;

    let filter = {};
    if (search) {
      filter.name = { $regex: search, $options: "i" };
    }
    if (category) {
      filter.category = category;
    }

    const products = await Product.find(filter);
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

module.exports = router;