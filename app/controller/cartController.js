const status = require("http-status");
const response = require("../utils/response");

// Add product to cart
const addToCart = async (req, res) => {
  try {
    const { productId, name, thumbnail, price, ratingCount, category, email } =
      req.body;
  } catch (error) {}
};
