
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiShoppingBag,
  FiUsers,
  FiPlusCircle,
  FiLogOut,
  FiHome,
  FiX,
} from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "./Sidebar.css";

const Sidebar = ({ isOpen, onNavigate, onClose }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    onClose();
    logout();
    navigate("/login");
  };

  const closeAfterNavigation = () => {
    onNavigate();
  };

  return (
    <aside
      className={`admin-sidebar ${isOpen ? "sidebar-open" : ""}`}
    >
      <div className="admin-sidebar-header">
        <Link
          to="/"
          className="admin-sidebar-logo-link"
          onClick={closeAfterNavigation}
        >
          <div className="admin-sidebar-logo">
            <FiShoppingBag className="admin-sidebar-logo-icon" />
            <span className="admin-logo-text">
              Shop<span>Nest</span>
            </span>
          </div>
          <small>ADMIN PANEL</small>
        </Link>

        <button
          type="button"
          className="admin-sidebar-close"
          onClick={onClose}
          aria-label="Close sidebar"
        >
          <FiX />
        </button>
      </div>

      <nav className="admin-sidebar-nav">
        <NavLink to="/admin" end onClick={closeAfterNavigation}>
          <FiGrid /> Dashboard
        </NavLink>

        <NavLink to="/admin/products" onClick={closeAfterNavigation}>
          <FiPackage /> Products
        </NavLink>

        <NavLink to="/admin/add-product" onClick={closeAfterNavigation}>
          <FiPlusCircle /> Add Product
        </NavLink>

        <NavLink to="/admin/orders" onClick={closeAfterNavigation}>
          <FiShoppingBag /> Orders
        </NavLink>

        <NavLink to="/admin/users" onClick={closeAfterNavigation}>
          <FiUsers /> Users
        </NavLink>
      </nav>

      <div className="admin-sidebar-bottom">
        <NavLink to="/" onClick={closeAfterNavigation}>
          <FiHome /> Visit Store
        </NavLink>

        <button type="button" onClick={handleLogout}>
          <FiLogOut /> Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
