const Product = require("../models/Product");

// create product
const createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get all products
const getProducts = async (req, res) => {
  try {
    const products = await Product.find().populate("userId");
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// get single product
const getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("userId");
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// update product
const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// delete product
const deleteProduct = async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createProduct, getProducts, getProduct, updateProduct, deleteProduct };
