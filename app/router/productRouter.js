const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const productController = require("../controller/productController");

router.post("/create-product", productController.createProduct);
router.get("/products", productController.getAllProducts);
router.get("/products/:id", productController.getProductById);
router.delete("/products/:id", productController.deleteProductById);
router.put("/products/:id", productController.updateSingleProduct);

module.exports = router;
