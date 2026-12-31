
import { Link, useLocation, Navigate } from "react-router-dom";
import "./OrderSuccess.css";

const OrderSuccess = () => {
  const location = useLocation();
  const order = location.state?.order;

  // Direct URL open hone par checkout par bhejo
  if (!order) {
    return <Navigate to="/products" replace />;
  }

  return (
    <main className="order-success-page">
      <div className="order-success-card">
        <div className="success-icon">
          ✓
        </div>

        <h1>Order Placed Successfully!</h1>

        <p className="success-message">
          Thank you for shopping with ShopNest.
          Your order has been received successfully.
        </p>

        <div className="order-details">
          <div className="order-detail-row">
            <span>Order ID</span>
            <strong>{order._id}</strong>
          </div>

          <div className="order-detail-row">
            <span>Order Status</span>
            <strong className="status-placed">
              {order.orderStatus}
            </strong>
          </div>

          <div className="order-detail-row">
            <span>Payment Method</span>
            <strong>Cash on Delivery</strong>
          </div>

          <div className="order-detail-row">
            <span>Payment Status</span>
            <strong>Pending</strong>
          </div>

          <div className="order-detail-row total-row">
            <span>Total Amount</span>
            <strong>
              ₹{Number(order.totalAmount).toLocaleString("en-IN")}
            </strong>
          </div>
        </div>

        <p className="delivery-message">
          Your order will be processed soon.
        </p>

        <Link to="/products" className="continue-shopping-btn">
          <span>Continue Shopping</span>
          <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
};

export default OrderSuccess;
