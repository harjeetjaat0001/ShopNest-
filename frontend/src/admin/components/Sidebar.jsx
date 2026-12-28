import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiPackage,
  FiShoppingBag,
  FiUsers,
  FiPlusCircle,
  FiLogOut,
  FiHome,
} from "react-icons/fi";
import { useAuth } from "../../context/useAuth";
import "./Sidebar.css";

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <aside className="admin-sidebar">
      <Link to="/" className="admin-sidebar-logo-link">
        <div className="admin-sidebar-logo">
          Shop<span>Nest</span>
          <small>ADMIN PANEL</small>
        </div>
      </Link>

      <nav className="admin-sidebar-nav">
        <NavLink to="/admin" end>
          <FiGrid /> Dashboard
        </NavLink>

        <NavLink to="/admin/products">
          <FiPackage /> Products
        </NavLink>

        <NavLink to="/admin/add-product">
          <FiPlusCircle /> Add Product
        </NavLink>

        <NavLink to="/admin/orders">
          <FiShoppingBag /> Orders
        </NavLink>

        <NavLink to="/admin/users">
          <FiUsers /> Users
        </NavLink>
      </nav>

      <div className="admin-sidebar-bottom">
        <NavLink to="/">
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