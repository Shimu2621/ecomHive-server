const Product = require("../model/productModel");
const status = require("http-status");
const response = require("../utils/response");

// Create a product
const createProduct = async (req, res) => {
  try {
    const { name, image, price, description, ratings, category } = req.body;

    // Check if required fields exist
    if (!name || !image || !price || !description || !ratings || !category) {
      return res
        .status(status.BAD_REQUEST)
        .send(
          response.createErrorResponse(
            status.BAD_REQUEST,
            "All fields are required"
          )
        );
    }
    const newProduct = new Product(req.body);

    const result = await newProduct.save();
    res
      .status(status.status.CREATED)
      .send(
        response.createSuccessResponse(
          status.status.CREATED,
          "Product created successfully",
          result
        )
      );
  } catch (error) {
    res
      .status(status.status.INTERNAL_SERVER_ERROR)
      .send(
        response.createErrorResponse(
          status.status.INTERNAL_SERVER_ERROR,
          "Server error occured when creating a new product",
          error.message
        )
      );
  }
};

//Retrieve all products with categories, search and sorting
const getAllProducts = async (req, res) => {
  const { category, search, sort } = req.query;
  console.log(category);

  // Initialize filter object
  const filter = {};

  // Filter by categories
  if (category && category !== "all") {
    filter.category = { $regex: category, $options: "i" }; // Case-insensitive regex match
  }
  // Filter by search
  if (search) {
    filter.name = { $regex: search, $options: "i" };
  }

  // Sorting logic
  const sortOptions = {
    HighToLow: { rating: -1 }, // Sort by rating descending
    LowToHigh: { rating: 1 }, // Sort by rating ascending
    Newest: { createdAt: -1 }, // Sort by creation date descending
  };
  const sortRating = sortOptions[sort] || { createdAt: -1 }; // Default to newest if no valid sort option provided

  try {
    const products = await Product.find(filter).sort(sortRating);
    res
      .status(status.status.OK)
      .send(
        response.createSuccessResponse(
          status.status.OK,
          "Retrieve all products successfully",
          products
        )
      );
  } catch (error) {
    res
      .status(status.status.INTERNAL_SERVER_ERROR)
      .send(
        response.createErrorResponse(
          status.status.INTERNAL_SERVER_ERROR,
          "Server error occured when retrieving all products",
          error.message
        )
      );
  }
};

// Find a product by id
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    // console.log(id);

    const result = await Product.findById(id);
    res.send({
      data: result,
      status: 200,
      message: "Product retrieve by id successfully",
    });
  } catch (error) {
    res
      .status(status.status.INTERNAL_SERVER_ERROR)
      .send(
        response.createErrorResponse(
          status.status.INTERNAL_SERVER_ERROR,
          "Server error occured when retrieving a single products",
          error.message
        )
      );
  }
};

// Delete product
const deleteProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await Product.findByIdAndDelete(id);

    if (!result) {
      return res
        .status(status.status.NOT_FOUND)
        .send(
          response.createNotFoundResponse(
            status.status.NOT_FOUND,
            "Product not deleted successfully"
          )
        );
    }
    res
      .status(status.status.OK)
      .send(
        response.createSuccessResponse(
          status.status.OK,
          "Deleted a single product by id successfully",
          result
        )
      );
  } catch (error) {
    res
      .status(status.status.INTERNAL_SERVER_ERROR)
      .send(
        response.createErrorResponse(
          status.status.INTERNAL_SERVER_ERROR,
          "Server error occured when deleting a single product",
          error.message
        )
      );
  }
};

// Update product(put: all field change & patch: one field change)
const updateSingleProduct = async (req, res) => {
  const { id } = req.params;
  const updatedProduct = req.body;

  try {
    const result = await Product.findByIdAndUpdate(id, updatedProduct, {
      new: true,
    });

    if (!result) {
      return res
        .status(status.status.NOT_FOUND)
        .send(
          response.createNotFoundResponse(
            status.status.NOT_FOUND,
            "Product not updated"
          )
        );
    }
    res
      .status(status.status.OK)
      .send(
        response.createSuccessResponse(
          status.status.OK,
          "Updated a single Product by id successfully",
          result
        )
      );
  } catch (error) {
    res
      .status(status.status.INTERNAL_SERVER_ERROR)
      .send(
        response.createErrorResponse(
          status.status.INTERNAL_SERVER_ERROR,
          "Server error occured when updating a single product",
          error.message
        )
      );
  }
};

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
  deleteProductById,
  updateSingleProduct,
};
