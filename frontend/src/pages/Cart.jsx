
import { Link, useNavigate } from "react-router-dom";
import { FiTrash2, FiShoppingBag } from "react-icons/fi";
import { useShop } from "../context/useShop";
import "./Cart.css";

const formatPrice = (price) =>
  `₹${Number(price || 0).toLocaleString("en-IN")}`;

const Cart = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    cartTotal,
  } = useShop();

  const handleCheckout = () => {
    navigate("/checkout");
  };

  if (cartItems.length === 0) {
    return (
      <main className="cart-empty">
        <div className="cart-empty-icon">
          <FiShoppingBag />
        </div>

        <h1>Your Cart is Empty</h1>
        <p>Looks like you haven't added anything to your cart yet.</p>

        <Link to="/products" className="cart-continue-button">
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <h1>Shopping Cart</h1>
        <p>{cartItems.length} different product(s) in your cart</p>
      </div>

      <div className="cart-container">
        <section className="cart-items">
          {cartItems.map((item) => (
            <article className="cart-item" key={item._id}>
              <Link
                to={`/product/${item._id}`}
                className="cart-product-image"
              >
                <img
                  src={
                    item.images?.[0]?.url ||
                    "https://placehold.co/150x180?text=ShopNest"
                  }
                  alt={item.name}
                />
              </Link>

              <div className="cart-item-info">
                <Link to={`/product/${item._id}`}>
                  <h3>{item.name}</h3>
                </Link>

                <p className="cart-item-price">
                  {formatPrice(item.price)}
                </p>

                <div className="cart-quantity">
                  <button
                    type="button"
                    onClick={() => decreaseQuantity(item._id)}
                    disabled={item.quantity <= 1}
                    aria-label={`Decrease ${item.name} quantity`}
                  >
                    -
                  </button>

                  <span>{item.quantity}</span>

                  <button
                    type="button"
                    onClick={() => increaseQuantity(item._id)}
                    disabled={item.quantity >= item.stock}
                    aria-label={`Increase ${item.name} quantity`}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="cart-remove"
                  onClick={() => removeFromCart(item._id)}
                >
                  <FiTrash2 />
                  Remove
                </button>
              </div>

              <div className="cart-item-subtotal">
                {formatPrice(item.price * item.quantity)}
              </div>
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Order Summary</h2>

          <div className="cart-summary-row">
            <span>Subtotal</span>
            <span>{formatPrice(cartTotal)}</span>
          </div>

          <div className="cart-summary-row">
            <span>Shipping</span>
            <span>Calculated at checkout</span>
          </div>

          <div className="cart-summary-total">
            <span>Total</span>
            <strong>{formatPrice(cartTotal)}</strong>
          </div>

          <button
            type="button"
            className="cart-checkout-button"
            onClick={handleCheckout}
          >
            Proceed to Checkout
          </button>

          <Link to="/products" className="cart-continue-link">
            Continue Shopping
          </Link>

          <p className="cart-secure-note">
            Secure checkout
          </p>
        </aside>
      </div>
    </main>
  );
};

export default Cart;
