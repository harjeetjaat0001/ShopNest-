
import { useLocation } from "react-router-dom";
import { FiUser, FiBell } from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "./AdminNavbar.css";

const AdminNavbar = () => {
  const location = useLocation();
  const { user } = useAuth();

  const getPageTitle = () => {
    const path = location.pathname;

    if (path === "/admin") return "Dashboard";
    if (path.includes("add-product")) return "Add Product";
    if (path.includes("products")) return "Products";
    if (path.includes("orders")) return "Orders";
    if (path.includes("users")) return "Users";

    return "Admin Panel";
  };

  return (
    <header className="admin-navbar">
      <div className="admin-navbar-title">
        <h2>{getPageTitle()}</h2>
        <p>Welcome to ShopNest Admin Panel</p>
      </div>

      <div className="admin-navbar-actions">
        <button type="button" className="admin-notification">
          <FiBell />
        </button>

        <div className="admin-profile">
          <div className="admin-profile-icon">
            <FiUser />
          </div>

          <div>
            <strong>{user?.name || "Admin"}</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminNavbar;
