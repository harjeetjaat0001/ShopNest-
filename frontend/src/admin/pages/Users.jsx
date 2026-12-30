
import { useEffect, useState } from "react";
import { FiUsers, FiUserCheck, FiUserX, FiRefreshCw, FiSearch } from "react-icons/fi";
import api from "../../services/api";
import "./Users.css";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [refreshKey, setRefreshKey] = useState(0);

  // Fetch users from backend
  useEffect(() => {
    let isMounted = true;

    const timer = setTimeout(async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/admin/users", {
          params: { search: search.trim() },
        });

        if (isMounted) {
          setUsers(response.data.users || []);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Unable to load users."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }, 350);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [search, refreshKey]);

  // User statistics
  const verifiedUsers = users.filter(
    (user) => user.isVerified
  ).length;

  const unverifiedUsers = users.filter(
    (user) => !user.isVerified
  ).length;

  const getInitials = (name) => {
    return (name || "U")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("");
  };

  const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="admin-users">

      {/* Page Heading */}
      <div className="admin-page-heading users-page-heading">
        <div>
          <h1>Customers</h1>
          <p>Manage and view all registered customers.</p>
        </div>

        <button
          type="button"
          className="users-refresh-btn"
          onClick={() => setRefreshKey((prev) => prev + 1)}
          disabled={loading}
        >
          <FiRefreshCw />
          {loading ? "Loading..." : "Refresh Users"}
        </button>
      </div>

      {/* Error Message */}
      {error && (
        <div className="users-error">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="users-stats">

        <div className="users-stat-card">
          <div className="users-stat-icon total">
            <FiUsers />
          </div>
          <div>
            <span>Total Customers</span>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon verified">
            <FiUserCheck />
          </div>
          <div>
            <span>Verified Customers</span>
            <h2>{verifiedUsers}</h2>
          </div>
        </div>

        <div className="users-stat-card">
          <div className="users-stat-icon unverified">
            <FiUserX />
          </div>
          <div>
            <span>Unverified Customers</span>
            <h2>{unverifiedUsers}</h2>
          </div>
        </div>

      </div>

      {/* Users Table */}
      <div className="users-table-container">

        <div className="users-table-heading">
          <div>
            <h2>All Customers</h2>
            <p>Registered customer information</p>
          </div>

          <span className="users-count">
            {users.length} Customers
          </span>
        </div>

        {/* Search */}
        <div className="users-search-wrapper">
          <FiSearch />

          <input
            type="text"
            placeholder="Search by customer name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="users-loading">
            Loading customers...
          </div>
        ) : error ? (
          <div className="users-empty">
            Unable to display customers.
          </div>
        ) : users.length === 0 ? (
          <div className="users-empty">
            <FiUsers />
            <h3>No customers found</h3>
            <p>Try searching with a different name or email.</p>
          </div>
        ) : (
          <div className="users-table-scroll">
            <table className="admin-users-table">

              <thead>
                <tr>
                  <th>Customer</th>
                  <th>Email Address</th>
                  <th>Role</th>
                  <th>Verification</th>
                  <th>Registered Date</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => (
                  <tr key={user._id}>

                    <td>
                      <div className="users-customer-info">
                        <div className="users-avatar">
                          {getInitials(user.name)}
                        </div>

                        <strong>{user.name || "Customer"}</strong>
                      </div>
                    </td>

                    <td className="users-email">
                      {user.email}
                    </td>

                    <td>
                      <span className="users-role">
                        Customer
                      </span>
                    </td>

                    <td>
                      <span
                        className={`users-verification ${
                          user.isVerified ? "verified" : "unverified"
                        }`}
                      >
                        {user.isVerified ? "Verified" : "Not Verified"}
                      </span>
                    </td>

                    <td className="users-date">
                      {formatDate(user.createdAt)}
                    </td>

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

export default Users;
