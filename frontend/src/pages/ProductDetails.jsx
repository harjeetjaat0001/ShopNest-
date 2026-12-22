
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../services/api";
import { useShop } from "../context/useShop";
import "./ProductDetails.css";

const ProductDetails = () => {
  const { productId } = useParams();
  const { addToCart } = useShop();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/products/${productId}`);
        setProduct(response.data.product);
        setQuantity(1);
      } catch (err) {
        setError(
          err.response?.data?.message || "Product not found"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;

    addToCart(product, quantity);
    setMessage(`${quantity} item(s) added to cart!`);

    setTimeout(() => setMessage(""), 2500);
  };

  if (loading) {
    return <div className="pd-message">Loading product...</div>;
  }

  if (error || !product) {
    return (
      <div className="pd-message">
        <p>{error || "Product not found"}</p>
        <Link to="/products">Back to Shop</Link>
      </div>
    );
  }

  const productImage =
    product.images?.[0]?.url ||
    "https://placehold.co/500x600?text=ShopNest";

  return (
    <main className="pd-container">
      <div className="pd-image">
        <img src={productImage} alt={product.name} />
      </div>

      <div className="pd-info">
        <p className="pd-category">{product.category}</p>

        <h1>{product.name}</h1>

        <h2>₹{product.price}</h2>

        <p className="pd-description">
          {product.description || "No description available."}
        </p>

        <p className="pd-stock">
          {product.stock > 0
            ? `${product.stock} items available`
            : "Currently out of stock"}
        </p>

        {product.stock > 0 && (
          <div className="pd-quantity">
            <span>Quantity:</span>

            <button
              type="button"
              onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
              disabled={quantity <= 1}
            >
              -
            </button>

            <span>{quantity}</span>

            <button
              type="button"
              onClick={() =>
                setQuantity((prev) =>
                  Math.min(product.stock, prev + 1)
                )
              }
              disabled={quantity >= product.stock}
            >
              +
            </button>
          </div>
        )}

        <button
          className="pd-cart-button"
          disabled={product.stock <= 0}
          onClick={handleAddToCart}
        >
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>

        {message && (
          <p className="pd-success">{message}</p>
        )}

        <Link to="/products" className="pd-back">
          ← Back to Shop
        </Link>
      </div>
    </main>
  );
};

export default ProductDetails;
