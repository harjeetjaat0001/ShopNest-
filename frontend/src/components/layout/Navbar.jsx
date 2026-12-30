
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiShoppingBag,
} from "react-icons/fi";

import { useShop } from "../../context/useShop";
import { useAuth } from "../../context/useAuth";
import "./Navbar.css";

const Navbar = () => {
  const { cartCount } = useShop();
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleLogout = () => {
    logout();
    closeMenu();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-top">
        {/* Brand Logo */}
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-icon">
            <FiShoppingBag />
          </span>

          <span className="navbar-brand-name">
            Shop<span>Nest</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="navbar-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/mens">Men</NavLink>
          <NavLink to="/womens">Women</NavLink>
          <NavLink to="/kids">Kids</NavLink>
        </nav>

        {/* Actions */}
        <div className="navbar-actions">
          {isLoggedIn ? (
            <>
              <span className="navbar-user">
                <FiUser />
                <span className="navbar-user-name">
                  {user?.name}
                </span>
              </span>

              {user?.role === "admin" && (
                <Link
                  to="/admin"
                  className="navbar-action-button admin-link"
                >
                  Admin
                </Link>
              )}

              <button
                type="button"
                className="navbar-action-button logout-button"
                onClick={handleLogout}
                title="Logout"
              >
                <FiLogOut />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <Link to="/login" className="navbar-action-button">
              <FiUser />
              <span>Login</span>
            </Link>
          )}

          {/* Cart */}
          <Link
            to="/cart"
            className="cart-button"
            title="Cart"
            aria-label={`Shopping cart, ${cartCount} items`}
          >
            <FiShoppingCart />

            <span key={cartCount} className="cart-count">
              {cartCount > 99 ? "99+" : cartCount}
            </span>
          </Link>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="navbar-menu-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={
              menuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <nav
        id="mobile-navigation"
        className={`mobile-navbar-links ${
          menuOpen ? "show" : ""
        }`}
      >
        <NavLink to="/" onClick={closeMenu}>Home</NavLink>
        <NavLink to="/products" onClick={closeMenu}>Shop</NavLink>
        <NavLink to="/mens" onClick={closeMenu}>Men</NavLink>
        <NavLink to="/womens" onClick={closeMenu}>Women</NavLink>
        <NavLink to="/kids" onClick={closeMenu}>Kids</NavLink>
      </nav>
    </header>
  );
};

export default Navbar;
