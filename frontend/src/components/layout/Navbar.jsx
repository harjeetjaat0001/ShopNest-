
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiShoppingBag,
  FiShield,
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
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          <span className="navbar-logo-icon">
            <FiShoppingBag />
          </span>

          <span className="navbar-brand-name">
            Shop<span>Nest</span>
          </span>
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

          <button
  type="button"
  className={`navbar-menu-toggle ${menuOpen ? "menu-active" : ""}`}
  onClick={() => setMenuOpen((prev) => !prev)}
  aria-label={menuOpen ? "Close menu" : "Open menu"}
  aria-expanded={menuOpen}
  aria-controls="mobile-navigation"
>
  <FiMenu />
</button>
        </div>
      </div>

      {/* Mobile Overlay */}
      <button
        type="button"
        className={`mobile-menu-overlay ${
          menuOpen ? "show" : ""
        }`}
        onClick={closeMenu}
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
      />

      {/* Mobile Drawer */}
      <nav
        id="mobile-navigation"
        className={`mobile-navbar-links ${
          menuOpen ? "show" : ""
        }`}
        aria-hidden={!menuOpen}
      >
        <div className="mobile-drawer-header">
          <span className="mobile-drawer-title">
            Menu
          </span>

         <button
  type="button"
  className="mobile-drawer-close"
  onClick={closeMenu}
  aria-label="Close navigation menu"
>
  <FiX />
</button>
        </div>

        <div className="mobile-drawer-content">
          <div className="mobile-navigation-group">
            <span className="mobile-section-label">
              DISCOVER
            </span>

            <NavLink to="/" onClick={closeMenu}>
              Home
            </NavLink>

            <NavLink to="/products" onClick={closeMenu}>
              Shop All
            </NavLink>

            <NavLink to="/mens" onClick={closeMenu}>
              Men
            </NavLink>

            <NavLink to="/womens" onClick={closeMenu}>
              Women
            </NavLink>

            <NavLink to="/kids" onClick={closeMenu}>
              Kids
            </NavLink>
          </div>

          <div className="mobile-drawer-divider" />

          <div className="mobile-account-section">
            <span className="mobile-section-label">
              ACCOUNT
            </span>

            {isLoggedIn ? (
              <>
                <div className="mobile-user-card">
                  <div className="mobile-user-avatar">
                    <FiUser />
                  </div>

                  <div className="mobile-user-details">
                    <span className="mobile-user-name">
                      {user?.name || "User"}
                    </span>

                    <span className="mobile-user-caption">
                      Welcome to ShopNest
                    </span>
                  </div>

                  <span className="mobile-user-role">
                    {user?.role === "admin" ? "ADMIN" : "USER"}
                  </span>
                </div>

                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="mobile-dashboard-link"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="mobile-dashboard-icon">
                      <FiShield />
                    </span>

                    <span>Admin Dashboard</span>

                    <span className="mobile-link-arrow">
                      →
                    </span>
                  </Link>
                )}

                <button
                  type="button"
                  className="mobile-logout-button"
                  onClick={handleLogout}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <Link
                to="/login"
                className="mobile-login-link"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiUser />
                Login to your account
              </Link>
            )}
          </div>
        </div>

        <div className="mobile-drawer-footer">
          <FiShoppingBag />
          <span>ShopNest</span>
          <span className="mobile-footer-tagline">
            Your everyday shopping destination
          </span>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
