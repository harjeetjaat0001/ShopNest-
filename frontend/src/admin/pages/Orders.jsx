
import { useCallback, useEffect, useState } from "react";
import { useShop } from "../../context/useShop";
import api from "../../services/api";
import "./Orders.css";

const ORDER_STATUSES = [
  "PLACED",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
];

const OrderSkeleton = () => (
  <div className="order-skeleton-block skeleton-pulse" />
);

const renderTableSkeleton = () => (
  <table className="admin-orders-table">
    <thead>
      <tr>
        <th>Order ID</th>
        <th>Customer</th>
        <th>Products</th>
        <th>Total</th>
        <th>Payment</th>
        <th>Order Status</th>
        <th>Date</th>
      </tr>
    </thead>

    <tbody>
      {Array.from({ length: 6 }).map((_, index) => (
        <tr key={index} className="orders-skeleton-row">
          <td><OrderSkeleton /></td>

          <td>
            <div className="skeleton-stack">
              <OrderSkeleton />
              <OrderSkeleton />
            </div>
          </td>

          <td>
            <div className="skeleton-stack">
              <OrderSkeleton />
              <OrderSkeleton />
            </div>
          </td>

          <td><OrderSkeleton /></td>

          <td>
            <div className="skeleton-stack">
              <OrderSkeleton />
              <OrderSkeleton />
            </div>
          </td>

          <td><OrderSkeleton /></td>
          <td><OrderSkeleton /></td>
        </tr>
      ))}
    </tbody>
  </table>
);

const Orders = () => {
  const { showNotification } = useShop();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  // Fetch orders from backend
  const fetchOrders = useCallback(async () => {
    try {
      setError("");

      const response = await api.get("/orders/admin/all");

      setOrders(response.data.orders || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load orders."
      );
    }
  }, []);

  // Initial API call
  useEffect(() => {
    let isMounted = true;

    const loadOrders = async () => {
      try {
        const response = await api.get("/orders/admin/all");

        if (isMounted) {
          setOrders(response.data.orders || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
            "Unable to load orders."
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

  // Refresh orders
  const handleRefresh = async () => {
    setRefreshing(true);

    try {
      await fetchOrders();
    } finally {
      setRefreshing(false);
    }
  };

  // Update order status
  const handleStatusChange = async (orderId, orderStatus) => {
    try {
      setUpdatingId(orderId);

      const response = await api.patch(
        `/orders/admin/${orderId}/status`,
        { orderStatus }
      );

      const updatedOrder = response.data.order;

      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order._id === orderId ? updatedOrder : order
        )
      );

      showNotification({
        type: "success",
        message: `Order status updated to ${orderStatus}.`,
      });
    } catch (err) {
      showNotification({
        type: "error",
        message:
          err.response?.data?.message ||
          "Unable to update order status.",
      });
    } finally {
      setUpdatingId("");
    }
  };

  const pendingOrders = orders.filter(
    (order) => order.orderStatus === "PLACED"
  ).length;

  const confirmedOrders = orders.filter(
    (order) => order.orderStatus === "CONFIRMED"
  ).length;

  const deliveredOrders = orders.filter(
    (order) => order.orderStatus === "DELIVERED"
  ).length;

  return (
    <div className="admin-orders">
      <div className="admin-page-heading">
        <div>
          <h1>Orders</h1>
          <p>Manage and track all customer orders.</p>
        </div>

        <button
          className="orders-refresh-btn"
          onClick={handleRefresh}
          disabled={loading || refreshing}
        >
          {refreshing ? "Refreshing..." : "Refresh Orders"}
        </button>
      </div>

      {error && (
        <div className="orders-error">
          {error}
        </div>
      )}

      <div className="orders-stats">
        {loading ? (
          Array.from({ length: 4 }).map((_, index) => (
            <div
              className="orders-stat-card orders-stat-skeleton"
              key={index}
            >
              <OrderSkeleton />
              <div className="stat-number-skeleton">
                <OrderSkeleton />
              </div>
            </div>
          ))
        ) : (
          <>
            <div className="orders-stat-card">
              <span>Total Orders</span>
              <h2>{orders.length}</h2>
            </div>

            <div className="orders-stat-card pending">
              <span>Pending Orders</span>
              <h2>{pendingOrders}</h2>
            </div>

            <div className="orders-stat-card confirmed">
              <span>Confirmed Orders</span>
              <h2>{confirmedOrders}</h2>
            </div>

            <div className="orders-stat-card delivered">
              <span>Delivered Orders</span>
              <h2>{deliveredOrders}</h2>
            </div>
          </>
        )}
      </div>

      <div className="orders-table-container">
        <div className="orders-table-heading">
          <h2>All Orders</h2>

          <span>
            {loading ? "Loading..." : `${orders.length} Orders`}
          </span>
        </div>

        {loading ? (
          renderTableSkeleton()
        ) : orders.length === 0 ? (
          <p className="table-message">
            No orders found.
          </p>
        ) : (
          <table className="admin-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Products</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Order Status</th>
                <th>Date</th>
              </tr>
            </thead>

            <tbody>
              {orders.map((order) => (
                <tr key={order._id}>
                  <td>
                    <span className="order-id">
                      #{order._id.slice(-8).toUpperCase()}
                    </span>
                  </td>

                  <td>
                    <div className="order-customer">
                      <strong>
                        {order.user?.name || "Customer"}
                      </strong>

                      <small>
                        {order.user?.email || "N/A"}
                      </small>
                    </div>
                  </td>

                  <td>
                    <div className="order-products">
                      {order.items?.map((item, index) => (
                        <div
                          className="order-product-item"
                          key={`${item.product}-${index}`}
                        >
                          <span>{item.name}</span>

                          <small>
                            Qty: {item.quantity}
                          </small>
                        </div>
                      ))}
                    </div>
                  </td>

                  <td className="order-amount">
                    ₹{order.totalAmount?.toLocaleString("en-IN")}
                  </td>

                  <td>
                    <div className="order-payment">
                      <strong>{order.paymentMethod}</strong>

                      <span
                        className={`payment-badge ${
                          order.paymentStatus?.toLowerCase()
                        }`}
                      >
                        {order.paymentStatus}
                      </span>
                    </div>
                  </td>

                  <td>
                    <select
                      className={`order-status-select ${
                        order.orderStatus?.toLowerCase()
                      }`}
                      value={order.orderStatus}
                      disabled={updatingId === order._id}
                      onChange={(e) =>
                        handleStatusChange(
                          order._id,
                          e.target.value
                        )
                      }
                    >
                      {ORDER_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {status}
                        </option>
                      ))}
                    </select>

                    {updatingId === order._id && (
                      <small className="updating-text">
                        Updating...
                      </small>
                    )}
                  </td>

                  <td>
                    <span className="order-date">
                      {new Date(
                        order.createdAt
                      ).toLocaleDateString("en-IN")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Orders;
