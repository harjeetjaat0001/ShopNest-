
import express from "express";
import upload from "../middleware/uploadMiddleware.js";

import {
    uploadImage,
    uploadMultipleImages
} from "../controllers/uploadController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import adminMiddleware from "../middleware/adminMiddleware.js";

const router = express.Router();

// Only authenticated admins can upload images
router.post(
    "/single",
    authMiddleware,
    adminMiddleware,
    upload.single("image"),
    uploadImage
);

router.post(
    "/multiple",
    authMiddleware,
    adminMiddleware,
    upload.array("images", 5),
    uploadMultipleImages
);

export default router;
