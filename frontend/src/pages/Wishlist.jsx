
import { Link } from "react-router-dom";
import {
  FiHeart,
  FiShoppingCart,
  FiTrash2,
  FiArrowRight,
} from "react-icons/fi";

import { useShop } from "../context/useShop";
import "./Wishlist.css";

const Wishlist = () => {
  const {
    wishlist,
    wishlistLoading,
    addToCart,
    removeFromWishlist,
  } = useShop();

  if (wishlistLoading) {
    return (
      <div className="wishlist-loading">
        <div className="wishlist-spinner"></div>
        <p>Loading your wishlist...</p>
      </div>
    );
  }

  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="wishlist-empty">
        <div className="wishlist-empty-icon">
          <FiHeart />
        </div>

        <h1>Your Wishlist is Empty</h1>

        <p>
          You haven't saved any products yet.
          Explore our collection and save your favourites here.
        </p>

        <Link to="/products" className="wishlist-shop-button">
          Continue Shopping
          <FiArrowRight />
        </Link>
      </div>
    );
  }

  return (
    <main className="wishlist-page">
      <div className="wishlist-heading">
        <div>
          <span className="wishlist-eyebrow">
            YOUR COLLECTION
          </span>

          <h1>My Wishlist</h1>

          <p>
            Your favourite products, all in one place.
          </p>
        </div>

        <span className="wishlist-count">
          <FiHeart />
          {wishlist.length}{" "}
          {wishlist.length === 1 ? "Item" : "Items"}
        </span>
      </div>

      <div className="wishlist-grid">
        {wishlist.map((product) => {
          const productId = product._id;
          const image =
            product.images?.[0]?.url ||
            product.image ||
            "";

          return (
            <article
              className="wishlist-card"
              key={productId}
            >
              <Link
                to={`/product/${productId}`}
                className="wishlist-image-link"
              >
                <div className="wishlist-image">
                  {image ? (
                    <img
                      src={image}
                      alt={product.name}
                    />
                  ) : (
                    <div className="wishlist-no-image">
                      <FiShoppingCart />
                    </div>
                  )}
                </div>
              </Link>

              <div className="wishlist-card-content">
                <span className="wishlist-category">
                  {product.category || "ShopNest Collection"}
                </span>

                <Link
                  to={`/product/${productId}`}
                  className="wishlist-product-name"
                >
                  {product.name}
                </Link>

                <p className="wishlist-price">
                  ₹{Number(product.price || 0).toLocaleString("en-IN")}
                </p>

                <div className="wishlist-card-actions">
                  <button
                    type="button"
                    className="wishlist-add-button"
                    onClick={() => addToCart(product)}
                  >
                    <FiShoppingCart />
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    className="wishlist-remove-button"
                    onClick={() => removeFromWishlist(productId)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    title="Remove from wishlist"
                  >
                    <FiTrash2 />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
};

export default Wishlist;
