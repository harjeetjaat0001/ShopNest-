
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// Single Image Upload
export const uploadImage = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload an image"
            });
        }

        const stream = cloudinary.uploader.upload_stream(
            { folder: "ShopNest" },
            (error, result) => {
                if (error) {
                    return res.status(500).json({
                        message: "Cloudinary Upload Failed",
                        error: error.message
                    });
                }

                return res.status(200).json({
                    message: "Image uploaded successfully",
                    imageUrl: result.secure_url,
                    publicId: result.public_id
                });
            }
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Image Upload Failed"
        });
    }
};

// Helper Function for Cloudinary Upload
const uploadToCloudinary = (fileBuffer) => {
    return new Promise((resolve, reject) => {

        const stream = cloudinary.uploader.upload_stream(
            { folder: "ShopNest" },
            (error, result) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({
                        imageUrl: result.secure_url,
                        publicId: result.public_id
                    });
                }
            }
        );

        streamifier.createReadStream(fileBuffer).pipe(stream);
    });
};

// Multiple Images Upload
export const uploadMultipleImages = async (req, res) => {
    try {
        if (!req.files || req.files.length === 0) {
            return res.status(400).json({
                message: "Please upload images"
            });
        }

        const uploadPromises = req.files.map((file) => {
    return uploadToCloudinary(file.buffer);
});

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: "Multiple image upload failed"
        });
    }
};
