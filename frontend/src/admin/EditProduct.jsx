
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave, FaArrowLeft, FaImage } from "react-icons/fa";
import { useShop } from "../context/useShop";
import api from "../services/api";
import "./EditProduct.css";

const EditProduct = () => {
  const { id } = useParams();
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
  const [currentImage, setCurrentImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        const product = response.data.product;

        setFormData({
          name: product.name || "",
          description: product.description || "",
          price: product.price ?? "",
          category: product.category || "",
          stock: product.stock ?? "",
        });

        setCurrentImage(product.images?.[0]?.url || "");
      } catch (err) {
        showNotification({
          type: "error",
          message:
            err.response?.data?.message || "Product load nahi hua.",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, showNotification]);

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

    setSaving(true);

    try {
      let updatedImages;

      // Upload new image only if user selected one
      if (imageFile) {
        const uploadData = new FormData();
        uploadData.append("image", imageFile);

        const uploadResponse = await api.post(
          "/upload/single",
          uploadData
        );

        const { imageUrl, publicId } = uploadResponse.data;

        updatedImages = [
          {
            public_id: publicId,
            url: imageUrl,
          },
        ];
      }

      const payload = {
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
      };

      // Keep existing image if no new image was selected
      if (updatedImages) {
        payload.images = updatedImages;
      }

      await api.put(`/products/${id}`, payload);

      showNotification({
        type: "success",
        message: "Product updated successfully!",
      });

      setTimeout(() => {
        navigate("/admin/products");
      }, 1000);
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Product update nahi ho paaya.",
      });
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p>Loading product...</p>;

  return (
    <div className="add-product-page">
      <div className="add-product-heading">
        <div>
          <h1>Edit Product</h1>
          <p>Update your ShopNest product details.</p>
        </div>

        <button
          type="button"
          className="back-products-btn"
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
            required
          />
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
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
              min="0"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Stock Quantity</label>
            <input
              type="number"
              name="stock"
              min="0"
              value={formData.stock}
              onChange={handleChange}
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

        <div className="form-group">
          <label>
            <FaImage /> Current Product Image
          </label>

          {currentImage ? (
            <img
              src={currentImage}
              alt="Current product"
              style={{
                width: "150px",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
                marginBottom: "12px",
              }}
            />
          ) : (
            <p>No existing image</p>
          )}

          <label>Choose New Image (Optional)</label>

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
          disabled={saving}
        >
          <FaSave />
          {saving ? "Uploading & Updating..." : "Update Product"}
        </button>
      </form>
    </div>
  );
};

export default EditProduct;
