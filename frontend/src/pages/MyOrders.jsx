import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  FiPackage,
  FiShoppingBag,
  FiCalendar,
  FiArrowRight,
  FiRefreshCw,
  FiMapPin,
  FiCheck,
  FiTruck,
  FiXCircle,
} from "react-icons/fi";

import api from "../services/api";
import "./MyOrders.css";

const ORDER_STEPS = [
  {
    status: "PLACED",
    label: "Order Placed",
    icon: FiPackage,
  },
  {
    status: "CONFIRMED",
    label: "Confirmed",
    icon: FiCheck,
  },
  {
    status: "SHIPPED",
    label: "Shipped",
    icon: FiTruck,
  },
  {
    status: "DELIVERED",
    label: "Delivered",
    icon: FiCheck,
  },
];

const formatPrice = (price) => {
  return `₹${Number(price || 0).toLocaleString("en-IN")}`;
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const getStatusClass = (status) => {
  return String(status || "PLACED").toLowerCase();
};

function OrderTracking({ status }) {
  const currentIndex = ORDER_STEPS.findIndex(
    (step) => step.status === status
  );

  if (status === "CANCELLED") {
    return (
      <div className="tracking-cancelled">
        <FiXCircle />
        <span>This order has been cancelled.</span>
      </div>
    );
  }

  return (
    <div className="order-tracking">
      {ORDER_STEPS.map((step, index) => {
        const StepIcon = step.icon;

        const completed = currentIndex >= index;
        const active = currentIndex === index;

        return (
          <div
            className={`tracking-step ${
              completed ? "completed" : ""
            } ${active ? "active" : ""}`}
            key={step.status}
          >
            <div className="tracking-icon">
              <StepIcon />
            </div>

            <span className="tracking-label">{step.label}</span>

            {index !== ORDER_STEPS.length - 1 && (
              <div
                className={`tracking-line ${
                  currentIndex > index ? "completed" : ""
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function OrderSkeleton() {
  return (
    <div className="order-skeleton">
      <div className="skeleton skeleton-heading" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-product" />
      <div className="skeleton skeleton-product" />
      <div className="skeleton skeleton-line short" />
    </div>
  );
}

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  // Initial API request
  useEffect(() => {
    let isMounted = true;

    const loadOrders = async () => {
      try {
        const response = await api.get("/orders/my-orders");

        if (isMounted) {
          const orderData = response.data.orders || [];
          setOrders(orderData);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              "Unable to load your orders. Please try again."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadOrders();

    return () => {
      isMounted = false;
    };
  }, []);

  // Refresh button API request
  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      setError("");

      const response = await api.get("/orders/my-orders");

      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to refresh orders. Please try again."
      );
    } finally {
      setRefreshing(false);
    }
  };

  if (loading) {
    return (
      <div className="my-orders-page">
        <div className="my-orders-container">
          <div className="orders-heading">
            <div>
              <p className="orders-eyebrow">YOUR ACCOUNT</p>
              <h1>My Orders</h1>
              <p>Loading your order history...</p>
            </div>
          </div>

          <OrderSkeleton />
          <OrderSkeleton />
        </div>
      </div>
    );
  }

  return (
    <div className="my-orders-page">
      <div className="my-orders-container">
        <div className="orders-heading">
          <div>
            <p className="orders-eyebrow">YOUR ACCOUNT</p>
            <h1>My Orders</h1>
            <p>View and track all your purchases in one place.</p>
          </div>

          <button
            className="orders-refresh-btn"
            onClick={handleRefresh}
            disabled={refreshing}
          >
            <FiRefreshCw className={refreshing ? "refresh-spinning" : ""} />
            {refreshing ? "Refreshing..." : "Refresh"}
          </button>
        </div>

        {error && (
          <div className="orders-error">
            <span>{error}</span>

            <button onClick={handleRefresh}>
              Try Again
            </button>
          </div>
        )}

        {!error && orders.length === 0 && (
          <div className="orders-empty">
            <div className="empty-icon">
              <FiShoppingBag />
            </div>

            <h2>No orders yet</h2>

            <p>
              You haven't placed any orders. Your purchases will appear here.
            </p>

            <Link to="/products" className="continue-shopping-btn">
              Start Shopping <FiArrowRight />
            </Link>
          </div>
        )}

        {orders.length > 0 && (
          <div className="orders-list">
            {orders.map((order) => (
              <article className="order-card" key={order._id}>
                <div className="order-card-header">
                  <div className="order-info">
                    <span className="order-label">ORDER ID</span>
                    <h3>#{order._id?.slice(-8).toUpperCase()}</h3>
                  </div>

                  <div className="order-date">
                    <FiCalendar />
                    <span>{formatDate(order.createdAt)}</span>
                  </div>

                  <span
                    className={`order-status ${getStatusClass(
                      order.orderStatus
                    )}`}
                  >
                    {order.orderStatus || "PLACED"}
                  </span>
                </div>

                <div className="order-products">
                  {(order.items || []).map((item, index) => (
                    <div
                      className="order-product"
                      key={item._id || item.product || index}
                    >
                      <div className="order-product-image">
                        {item.image ? (
                          <img src={item.image} alt={item.name} />
                        ) : (
                          <FiPackage />
                        )}
                      </div>

                      <div className="order-product-details">
                        <h4>{item.name || "Product"}</h4>
                        <p>Quantity: {item.quantity || 1}</p>
                      </div>

                      <div className="order-product-price">
                        {formatPrice(
                          Number(item.price || 0) *
                            Number(item.quantity || 1)
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-tracking-section">
                  <h4>Order Tracking</h4>
                  <OrderTracking status={order.orderStatus} />
                </div>

                {order.shippingAddress && (
                  <div className="order-address">
                    <div className="address-heading">
                      <FiMapPin />
                      <strong>Delivery Address</strong>
                    </div>

                    <p>
                      {order.shippingAddress.fullName}
                    </p>

                    <p>
                      {order.shippingAddress.street},{" "}
                      {order.shippingAddress.city},{" "}
                      {order.shippingAddress.state} -{" "}
                      {order.shippingAddress.pincode}
                    </p>

                    <p>
                      Phone: {order.shippingAddress.phone}
                    </p>
                  </div>
                )}

                <div className="order-card-footer">
                  <div className="order-payment-info">
                    <div>
                      <span>Payment Method</span>
                      <strong>{order.paymentMethod || "COD"}</strong>
                    </div>

                    <div>
                      <span>Payment Status</span>
                      <strong
                        className={`payment-status ${String(
                          order.paymentStatus || "PENDING"
                        ).toLowerCase()}`}
                      >
                        {order.paymentStatus || "PENDING"}
                      </strong>
                    </div>
                  </div>

                  <div className="order-total">
                    <span>Total Amount</span>
                    <strong>{formatPrice(order.totalAmount)}</strong>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MyOrders;