
import { Link } from "react-router-dom";
import { useShop } from "../../context/useShop";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { addToCart } = useShop();

  const image =
    product.images?.[0]?.url ||
    "https://placehold.co/400x500?text=ShopNest";

  const handleAddToCart = () => {
    if (!product || product.stock <= 0) return;

    addToCart(product);
  };

  return (
    <div className="product-card">
      <Link
        to={`/product/${product._id}`}
        className="product-card-link"
      >
        <div className="product-card-image">
          <img src={image} alt={product.name} />
        </div>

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
