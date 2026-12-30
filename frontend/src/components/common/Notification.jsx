
import { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  FiCheck,
  FiAlertCircle,
  FiInfo,
  FiShoppingBag,
  FiX,
} from "react-icons/fi";
import "./Notification.css";

const Notification = ({ notification, onClose }) => {
  useEffect(() => {
    if (!notification) return;

    const timer = setTimeout(onClose, 3500);

    return () => clearTimeout(timer);
  }, [notification, onClose]);

  if (!notification) return null;

  const type = notification.type || "info";
  const isCart = type === "cart";

  const notificationConfig = {
    success: {
      title: "Success",
      icon: <FiCheck />,
    },
    error: {
      title: "Something went wrong",
      icon: <FiAlertCircle />,
    },
    info: {
      title: "Notice",
      icon: <FiInfo />,
    },
    cart: {
      title: "Added to your cart",
      icon: <FiCheck />,
    },
  };

  const config = notificationConfig[type] || notificationConfig.info;
  const product = notification.product;

  return (
    <div
      className={`shop-notification notification-${type}`}
      role="status"
      aria-live={type === "error" ? "assertive" : "polite"}
    >
      <div className="notification-header">
        <div className={`notification-status ${type}`}>
          {config.icon}
          <span>{config.title}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close notification"
        >
          <FiX />
        </button>
      </div>

      {isCart && product ? (
        <>
          <div className="notification-product">
            {product.images?.[0]?.url || product.image ? (
              <img
                src={product.images?.[0]?.url || product.image}
                alt={product.name || "Product"}
              />
            ) : (
              <div className="notification-placeholder">
                <FiShoppingBag />
              </div>
            )}

            <div className="notification-product-info">
              <strong>{product.name}</strong>

              <span>
                ₹{Number(product.price || 0).toLocaleString("en-IN")}
              </span>
            </div>
          </div>

          <Link
            to="/cart"
            onClick={onClose}
            className="notification-cart-link"
          >
            View Cart
          </Link>
        </>
      ) : (
        <p className="notification-message">
          {notification.message}
        </p>
      )}
    </div>
  );
};

export default Notification;
