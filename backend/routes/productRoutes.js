import express from "express";

import {
    createProduct,
    getAllProducts,
    getSingleProduct,
    deleteProduct,
    updateProduct
} from "../controllers/productController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// CREATE PRODUCT 
// authMiddleware -> Check karta hai user logged in hai ya nahi
//adminMiddleware -> Check karta hai user admin hai ya nah
router.post("/create",authMiddleware,adminMiddleware, createProduct); // only Admin

// GET ALL PRODUCTS
router.get("/", getAllProducts);

// GET SINGLE PRODUCT
router.get("/:id", getSingleProduct);

// DELETE PRODUCT only Admin
router.delete("/:id",authMiddleware,adminMiddleware, deleteProduct);
// updated  only Admin
router.put("/:id",authMiddleware,adminMiddleware, updateProduct);

export default router;