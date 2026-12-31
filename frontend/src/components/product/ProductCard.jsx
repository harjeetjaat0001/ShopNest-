
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiHeart } from "react-icons/fi";

import { useShop } from "../../context/useShop";
import { useAuth } from "../../context/useAuth";

import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
  } = useShop();

  const { user } = useAuth();
  const navigate = useNavigate();

  const [wishlistBusy, setWishlistBusy] = useState(false);

  const image =
    product.images?.[0]?.url ||
    "https://placehold.co/400x500?text=ShopNest";

  const saved = isInWishlist(product._id);

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;
    addToCart(product);
  };

  const handleWishlist = async () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (wishlistBusy) return;

    setWishlistBusy(true);

    try {
      await toggleWishlist(product);
    } finally {
      setWishlistBusy(false);
    }
  };

  return (
    <div className="product-card">
      <div className="product-card-image">
        <Link
          to={`/product/${product._id}`}
          className="product-card-link"
        >
          <img src={image} alt={product.name} />
        </Link>

        <button
          type="button"
          className={`wishlist-heart-button ${
            saved ? "wishlist-heart-active" : ""
          }`}
          onClick={handleWishlist}
          disabled={wishlistBusy}
          aria-label={
            saved
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
          aria-pressed={saved}
          title={
            saved
              ? "Remove from wishlist"
              : "Add to wishlist"
          }
        >
          <FiHeart />
        </button>
      </div>

      <Link
        to={`/product/${product._id}`}
        className="product-card-link"
      >
        <div className="product-card-info">
          <h3>{product.name}</h3>

          <p className="product-price">
            ₹{product.price}
          </p>

          <p className="product-stock">
            {product.stock > 0 ? "In Stock" : "Out of Stock"}
          </p>
        </div>
      </Link>

      <div className="product-card-actions">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className="add-to-cart-button"
        >
          {product.stock > 0 ? "Add to Cart" : "Out of Stock"}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
