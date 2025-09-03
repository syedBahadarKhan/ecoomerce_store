const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const bodyParser = require("body-parser");
const Product = require("./models/Product");

const app = express();
app.use(bodyParser.json());
app.use(express.static("frontend"));

// Session for cart
app.use(session({
  secret: "ecommerce-secret",
  resave: false,
  saveUninitialized: true
}));

// Connect MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/ecommerce");

// Get all products
app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// Add to cart
app.post("/api/cart/:id", async (req, res) => {
  const productId = req.params.id;
  if (!req.session.cart) req.session.cart = [];
  req.session.cart.push(productId);
  res.json({ message: "Added to cart", cart: req.session.cart });
});

// View cart
app.get("/api/cart", (req, res) => {
  res.json(req.session.cart || []);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
