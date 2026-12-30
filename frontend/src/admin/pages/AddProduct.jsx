
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaSave, FaArrowLeft, FaImage } from "react-icons/fa";
import { useShop } from "../../context/useShop";
import api from "../../services/api";
import "./AddProduct.css";

const AddProduct = () => {
  const navigate = useNavigate();
  const { showNotification } = useShop();

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    stock: "",
  });

  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) {
      setImageFile(null);
      return;
    }

    if (!file.type.startsWith("image/")) {
      showNotification({
        type: "error",
        message: "Please select a valid image.",
      });

      e.target.value = "";
      setImageFile(null);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      showNotification({
        type: "error",
        message: "Image size 5MB se kam honi chahiye.",
      });

      e.target.value = "";
      setImageFile(null);
      return;
    }

    setImageFile(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      let images = [];

      // Step 1: Upload image to Cloudinary
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);

        const uploadResponse = await api.post(
          "/upload/single",
          uploadData
        );

        const { imageUrl, publicId } = uploadResponse.data;

        images.push({
          public_id: publicId,
          url: imageUrl,
        });
      }

      // Step 2: Create product
      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images,
      };

      await api.post("/products/create", payload);

      showNotification({
        type: "success",
        message: "Product added successfully!",
      });

      setTimeout(() => {
        navigate("/admin/products");
      }, 1000);
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Product add nahi ho paaya.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-page">
      <div className="add-product-heading">
        <div>
          <h1>Add New Product</h1>
          <p>Add a new product to your ShopNest store.</p>
        </div>

        <button
          className="back-products-btn"
          type="button"
          onClick={() => navigate("/admin/products")}
        >
          <FaArrowLeft /> Back to Products
        </button>
      </div>

      <form className="add-product-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter product name"
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter product description"
            rows="5"
            required
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Price (₹)</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              placeholder="Enter price"
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              placeholder="Enter stock"
              min="0"
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Select Category</option>
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
          </select>
        </div>

        {/* Cloudinary Image Upload */}
        <div className="form-group">
          <label>
            <FaImage /> Product Image (Optional)
          </label>

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          {imageFile && (
            <p className="selected-image">
              Selected: {imageFile.name}
            </p>
          )}

          <small>Maximum image size: 5MB</small>
        </div>

        <button
          type="submit"
          className="save-product-btn"
          disabled={loading}
        >
          <FaSave />
          {loading ? "Uploading & Saving..." : "Save Product"}
        </button>
      </form>
    </div>
  );
};

export default AddProduct;
