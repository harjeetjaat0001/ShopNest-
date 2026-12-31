
import User from "../models/User.js";
import Product from "../models/Product.js";

// GET USER WISHLIST
export const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate("wishlist");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    return res.status(200).json({
      message: "Wishlist fetched successfully",
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.log("Get Wishlist Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// ADD PRODUCT TO WISHLIST
export const addToWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const product = await Product.findById(productId);

    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const alreadyExists = user.wishlist.some(
      (id) => id.toString() === productId
    );

    if (alreadyExists) {
      return res.status(400).json({
        message: "Product already exists in wishlist",
      });
    }

    user.wishlist.push(productId);

    await user.save();

    return res.status(200).json({
      message: "Product added to wishlist",
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.log("Add Wishlist Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};

// REMOVE PRODUCT FROM WISHLIST
export const removeFromWishlist = async (req, res) => {
  try {
    const { productId } = req.params;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    user.wishlist = user.wishlist.filter(
      (id) => id.toString() !== productId
    );

    await user.save();

    return res.status(200).json({
      message: "Product removed from wishlist",
      wishlist: user.wishlist,
    });
  } catch (error) {
    console.log("Remove Wishlist Error:", error.message);

    return res.status(500).json({
      message: "Server Error",
    });
  }
};
