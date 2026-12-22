
import Product from "../models/Product.js";

// CREATE PRODUCT
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      price,
      category,
      stock,
      images,
    } = req.body;

    if (
      !name ||
      !description ||
      price === undefined ||
      !category ||
      stock === undefined
    ) {
      return res.status(400).json({
        message: "All fields are Required",
      });
    }

    const product = await Product.create({
      name,
      description,
      price,
      category,
      stock,
      images: Array.isArray(images) ? images : [],
    });

    res.status(201).json({
      message: "Product created successfully",
      product,
    });
  } catch (error) {
    console.log("Create Product Error:", error.message);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// GET ALL PRODUCTS
export const getAllProducts = async (req, res) => {
  try {
    const search = req.query.search;
    const query = {};

    if (search) {
      query.name = {
        $regex: search,
        $options: "i",
      };
    }

    const category = req.query.category;

    if (category) {
      query.category = category;
    }

    const products = await Product.find(query);

    res.status(200).json({
      message: "Products fetched successfully",
      totalProducts: products.length,
      products,
    });
  } catch (error) {
    console.log("Get Products Error:", error.message);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// GET SINGLE PRODUCT
export const getSingleProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product fetched successfully",
      product,
    });
  } catch (error) {
    console.log("Get Single Product Error:", error.message);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// DELETE PRODUCT
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product deleted successfully",
    });
  } catch (error) {
    console.log("Delete Product Error:", error.message);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

// UPDATE PRODUCT
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    console.log("Update Product Error:", error.message);

    res.status(500).json({
      message: "Server Error",
    });
  }
};
    