
import { useEffect, useState } from "react";
import api from "../services/api";
import StatsCard from "./components/StatsCard";

import {
  FaBox,
  FaUsers,
  FaShoppingCart,
  FaRupeeSign,
} from "react-icons/fa";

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
  const [error, setError] = useState("");
  const [ordersError, setOrdersError] = useState("");

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await api.get("/admin/stats");
        setStats(response.data.stats);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Failed to load dashboard stats"
        );
      } finally {
        setLoading(false);
      }
    };

    const fetchRecentOrders = async () => {
      try {
        const response = await api.get("/admin/recent-orders");
        setOrders(response.data.orders || []);
      } catch (err) {
        setOrdersError(
          err.response?.data?.message ||
            "Failed to load recent orders"
        );
      } finally {
        setOrdersLoading(false);
      }
    };

    fetchDashboardData();
    fetchRecentOrders();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Welcome to ShopNest Admin Panel.</p>
        </div>
      </div>

      {error && <p className="dashboard-error">{error}</p>}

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
          value={loading ? "..." : `₹${stats.totalRevenue}`}
          icon={<FaRupeeSign />}
          color="purple"
        />
      </div>

      <div className="recent-orders">
        <h2>Recent Orders</h2>

        {ordersLoading ? (
          <p>Loading recent orders...</p>
        ) : ordersError ? (
          <p className="dashboard-error">{ordersError}</p>
        ) : orders.length === 0 ? (
          <p>No orders available yet.</p>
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
                    <td>#{order._id.slice(-6).toUpperCase()}</td>

                    <td>
                      {order.user?.name || "Unknown User"}
                    </td>

                    <td>{formatDate(order.createdAt)}</td>

                    <td>₹{order.totalAmount}</td>

                    <td>{order.paymentStatus}</td>

                    <td>{order.orderStatus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
