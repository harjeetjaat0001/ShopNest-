
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import StatsCard from "./components/StatsCard";

import {
  FaBox,
  FaUsers,
  FaShoppingCart,
  FaRupeeSign,
} from "react-icons/fa";

import {
  FiArrowRight,
  FiRefreshCw,
  FiShoppingBag,
} from "react-icons/fi";

import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalUsers: 0,
    totalOrders: 0,
    totalRevenue: 0,
  });

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState("");
  const [ordersError, setOrdersError] = useState("");

  // Fetch Dashboard Statistics
  const fetchDashboardData = useCallback(async () => {
    try {
      const response = await api.get("/admin/stats");

      setStats(
        response.data.stats || {
          totalProducts: 0,
          totalUsers: 0,
          totalOrders: 0,
          totalRevenue: 0,
        }
      );

      setError("");
    } catch (err) {
      console.error("Dashboard Stats Error:", err);

      setError(
        err.response?.data?.message ||
          "Failed to load dashboard stats"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch Recent Orders
  const fetchRecentOrders = useCallback(async () => {
    try {
      const response = await api.get("/admin/recent-orders");

      setOrders(response.data.orders || []);
      setOrdersError("");
    } catch (err) {
      console.error("Recent Orders Error:", err);

      setOrdersError(
        err.response?.data?.message ||
          "Failed to load recent orders"
      );
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  // Refresh Dashboard
  const refreshDashboard = async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        fetchDashboardData(),
        fetchRecentOrders(),
      ]);
    } finally {
      setRefreshing(false);
    }
  };

  // Initial Dashboard Loading
  useEffect(() => {
    const loadDashboard = async () => {
      await Promise.all([
        fetchDashboardData(),
        fetchRecentOrders(),
      ]);
    };

    loadDashboard();
  }, [fetchDashboardData, fetchRecentOrders]);

  // Format Date
  const formatDate = (date) => {
    if (!date) return "N/A";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "N/A";
    }

    return parsedDate.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  // Format Currency
  const formatCurrency = (amount) => {
    return `₹${Number(amount || 0).toLocaleString("en-IN")}`;
  };

  // Order Status Styling
  const getStatusClass = (status) => {
    const normalizedStatus = String(status || "").toLowerCase();

    if (normalizedStatus === "delivered") return "delivered";
    if (normalizedStatus === "cancelled") return "cancelled";
    if (normalizedStatus === "shipped") return "shipped";
    if (normalizedStatus === "processing") return "processing";
    if (normalizedStatus === "placed") return "placed";
    if (normalizedStatus === "paid") return "paid";
    if (normalizedStatus === "pending") return "pending";

    return "default";
  };

  return (
    <div className="admin-dashboard">

      {/* Dashboard Heading */}
      <div className="dashboard-heading">
        <div>
          <span className="dashboard-eyebrow">
            SHOPNEST MANAGEMENT
          </span>

          <h1>Dashboard Overview</h1>

          <p>
            Here is what's happening with your store today.
          </p>
        </div>

        <div className="dashboard-heading-actions">
          <button
            type="button"
            className="dashboard-refresh-btn"
            onClick={refreshDashboard}
            disabled={refreshing}
          >
            <FiRefreshCw
              className={refreshing ? "loading-icon" : ""}
            />

            {refreshing ? "Refreshing..." : "Refresh"}
          </button>

          <Link
            to="/admin/add-product"
            className="dashboard-add-btn"
          >
            <FaBox />
            Add Product
          </Link>
        </div>
      </div>

      {/* Dashboard Error */}
      {error && (
        <div className="dashboard-alert">
          {error}
        </div>
      )}

      {/* Dashboard Statistics */}
      <div className="dashboard-stats">
        <StatsCard
          title="Total Products"
          value={loading ? "..." : stats.totalProducts}
          icon={<FaBox />}
          color="blue"
        />

        <StatsCard
          title="Total Users"
          value={loading ? "..." : stats.totalUsers}
          icon={<FaUsers />}
          color="green"
        />

        <StatsCard
          title="Total Orders"
          value={loading ? "..." : stats.totalOrders}
          icon={<FaShoppingCart />}
          color="orange"
        />

        <StatsCard
          title="Total Revenue"
          value={
            loading
              ? "..."
              : formatCurrency(stats.totalRevenue)
          }
          icon={<FaRupeeSign />}
          color="purple"
        />
      </div>

      {/* Recent Orders Section */}
      <section className="recent-orders">
        <div className="recent-orders-header">
          <div>
            <span className="dashboard-eyebrow">
              ORDER MANAGEMENT
            </span>

            <h2>Recent Orders</h2>

            <p>
              Keep track of your latest customer orders.
            </p>
          </div>

          <Link
            to="/admin/orders"
            className="view-all-orders"
          >
            View All <FiArrowRight />
          </Link>
        </div>

        {/* Orders Loading */}
        {ordersLoading ? (
          <div className="orders-message">
            <FiRefreshCw className="loading-icon" />
            Loading recent orders...
          </div>
        ) : ordersError ? (
          <div className="orders-message dashboard-alert">
            {ordersError}
          </div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <FiShoppingBag />

            <h3>No orders yet</h3>

            <p>
              New customer orders will appear here.
            </p>
          </div>
        ) : (
          <div className="recent-orders-table-wrapper">
            <table className="recent-orders-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Payment</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="order-id">
                      #{String(order._id || "")
                        .slice(-6)
                        .toUpperCase()}
                    </td>

                    <td className="customer-cell">
                      <div className="customer-avatar">
                        {(order.user?.name || "U")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <span>
                        {order.user?.name || "Unknown User"}
                      </span>
                    </td>

                    <td>
                      {formatDate(order.createdAt)}
                    </td>

                    <td className="order-amount">
                      {formatCurrency(order.totalAmount)}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          order.paymentStatus
                        )}`}
                      >
                        {order.paymentStatus || "Unknown"}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          order.orderStatus
                        )}`}
                      >
                        {order.orderStatus || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminDashboard;
