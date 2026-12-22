
import { Link, NavLink, useNavigate } from "react-router-dom";
import { FiShoppingCart, FiUser, FiLogOut } from "react-icons/fi";
import { useShop } from "../../context/useShop";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

const Navbar = () => {
  const { cartCount } = useShop();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <Link to="/" className="navbar-logo">
        Shop<span>Nest</span>
      </Link>

      <nav className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/mens">Men</NavLink>
        <NavLink to="/womens">Women</NavLink>
        <NavLink to="/kids">Kids</NavLink>
      </nav>

      <div className="navbar-actions">
        {isLoggedIn ? (
          <>
            <span className="navbar-user">
              <FiUser />
              <span>{user?.name}</span>
            </span>

            {user?.role === "admin" && (
              <Link to="/admin" className="login-button">
                Admin
              </Link>
            )}

            <button
              type="button"
              className="login-button"
              onClick={handleLogout}
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
          </>
        ) : (
          <Link to="/login" className="login-button">
            <FiUser />
            <span>Login</span>
          </Link>
        )}

        <Link to="/cart" className="cart-button" title="Cart">
          <FiShoppingCart />
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
