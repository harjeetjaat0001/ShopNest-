
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import { useShop } from "../../context/useShop";
import api from "../../services/api";
import "./Products.css";
import ProductTableSkeleton from "../components/Skeleton/ProductTableSkeleton";
import "../components/Skeleton/ProductTableSkeleton.css";

const Products = () => {
  const { showNotification } = useShop();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        const response = await api.get("/products");
        const productData = response.data.products || response.data;

        if (isMounted) {
          setProducts(Array.isArray(productData) ? productData : []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Products load nahi ho paaye."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/products/${id}`);

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );

      showNotification({
        type: "success",
        message: "Product deleted successfully.",
      });
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message || "Product delete failed.",
      });
    }
  };

  const ProductImage = ({ product }) =>
    product.images?.[0]?.url ? (
      <img src={product.images[0].url} alt={product.name} />
    ) : (
      <div className="no-product-image">No Image</div>
    );

  const ProductActions = ({ product }) => (
    <div className="product-actions">
      <Link
        to={`/admin/products/edit/${product._id}`}
        className="edit-product"
        title="Edit Product"
        aria-label={`Edit ${product.name}`}
      >
        <FaEdit />
      </Link>

      <button
        type="button"
        className="delete-product"
        onClick={() => handleDelete(product._id)}
        title="Delete Product"
        aria-label={`Delete ${product.name}`}
      >
        <FaTrash />
      </button>
    </div>
  );

  return (
    <div className="admin-products">
      <div className="admin-page-heading products-page-heading">
        <div>
          <h1>Products</h1>
          <p>Manage your store products.</p>
        </div>

        <Link to="/admin/add-product" className="add-product-btn">
          <FaPlus />
          Add Product
        </Link>
      </div>

      <div className="products-table-container">
        {loading ? (
          <ProductTableSkeleton />
        ) : error ? (
          <p className="table-message error">{error}</p>
        ) : products.length === 0 ? (
          <p className="table-message">No products found.</p>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="products-desktop-table">
              <table className="admin-products-table">
                <thead>
                  <tr>
                    <th>Product</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {products.map((product) => (
                    <tr key={product._id}>
                      <td>
                        <div className="admin-product-info">
                          <ProductImage product={product} />
                          <span>{product.name}</span>
                        </div>
                      </td>

                      <td>{product.category}</td>
                      <td>₹{product.price}</td>
                      <td>{product.stock}</td>

                      <td>
                        <ProductActions product={product} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Product Cards */}
            <div className="products-mobile-list">
              {products.map((product) => (
                <div className="mobile-product-card" key={product._id}>
                  <div className="mobile-product-top">
                    <ProductImage product={product} />

                    <div className="mobile-product-details">
                      <h3>{product.name}</h3>
                      <p>{product.category}</p>
                      <strong>₹{product.price}</strong>
                    </div>
                  </div>

                  <div className="mobile-product-bottom">
                    <span>
                      Stock: <strong>{product.stock}</strong>
                    </span>

                    <ProductActions product={product} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Products;
