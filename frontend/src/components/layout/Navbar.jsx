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
  FiPackage,
  FiHome,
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

        {/* LEFT: MENU + LOGO */}
        <div className="navbar-left">
          <button
            type="button"
            className={`navbar-menu-toggle ${
              menuOpen ? "menu-active" : ""
            }`}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>

          <Link
            to="/"
            className="navbar-logo"
            onClick={closeMenu}
          >
            <span className="navbar-logo-icon">
              <FiShoppingBag />
            </span>

            <span className="navbar-brand-name">
              Shop<span>Nest</span>
            </span>
          </Link>
        </div>

        {/* DESKTOP NAVIGATION */}
        <nav className="navbar-links">
          <NavLink to="/" end>
            Home
          </NavLink>

          <NavLink to="/products">
            Shop
          </NavLink>

          <NavLink to="/mens">
            Men
          </NavLink>

          <NavLink to="/womens">
            Women
          </NavLink>

          <NavLink to="/kids">
            Kids
          </NavLink>
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="navbar-actions">

          {/* DESKTOP ACCOUNT */}
          <div className="desktop-account-actions">
            {isLoggedIn ? (
              <>
                <Link
                  to="/profile"
                  className="navbar-user"
                  title="My Account"
                >
                  <span className="navbar-user-icon">
                    <FiUser />
                  </span>

                  <span className="navbar-user-name">
                    {user?.name || "My Account"}
                  </span>
                </Link>

                <Link
                  to="/my-orders"
                  className="navbar-action-button"
                >
                  <FiPackage />
                  <span>My Orders</span>
                </Link>

                {user?.role === "admin" && (
                  <Link
                    to="/admin"
                    className="navbar-action-button admin-link"
                  >
                    <FiShield />
                    <span>Admin</span>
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
              <Link
                to="/login"
                className="navbar-action-button"
              >
                <FiUser />
                <span>Login</span>
              </Link>
            )}
          </div>

          {/* MOBILE ACCOUNT */}
          <div className="mobile-account-wrapper">
            <Link
              to={isLoggedIn ? "/profile" : "/login"}
              className="mobile-account-button"
              aria-label={isLoggedIn ? "My Profile" : "Login"}
              title={isLoggedIn ? "My Profile" : "Login"}
              onClick={closeMenu}
            >
              <FiUser />
            </Link>

            {isLoggedIn && (
              <button
                type="button"
                className="mobile-logout-button-icon"
                onClick={handleLogout}
                aria-label="Logout"
                title="Logout"
              >
                <FiLogOut />
              </button>
            )}
          </div>

          {/* CART */}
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
        </div>
      </div>

      {/* MOBILE OVERLAY */}
      <button
        type="button"
        className={`mobile-menu-overlay ${
          menuOpen ? "show" : ""
        }`}
        onClick={closeMenu}
        aria-label="Close navigation menu"
        tabIndex={menuOpen ? 0 : -1}
      />

      {/* MOBILE DISCOVER DRAWER */}
      <nav
        id="mobile-navigation"
        className={`mobile-navbar-links ${
          menuOpen ? "show" : ""
        }`}
        aria-hidden={!menuOpen}
      >
        {/* DRAWER HEADER */}
        <div className="mobile-drawer-header">
          <div>
            <span className="mobile-drawer-title">
              Explore ShopNest
            </span>

            <p className="mobile-drawer-subtitle">
              Discover your next favourite
            </p>
          </div>

          <button
            type="button"
            className="mobile-drawer-close"
            onClick={closeMenu}
            aria-label="Close navigation menu"
            tabIndex={menuOpen ? 0 : -1}
          >
            <FiX />
          </button>
        </div>

        {/* DRAWER CONTENT */}
        <div className="mobile-drawer-content">

          {/* DISCOVER SECTION */}
          <section className="mobile-discover-section">
            <div className="mobile-section-heading">
              <span className="mobile-section-label">
                DISCOVER
              </span>

              <span className="mobile-section-caption">
                Explore collections
              </span>
            </div>

            <div className="mobile-discover-grid">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiHome />
                <span>Home</span>
              </NavLink>

              <NavLink
                to="/products"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiPackage />
                <span>Shop All</span>
              </NavLink>

              <NavLink
                to="/mens"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiUser />
                <span>Men</span>
              </NavLink>

              <NavLink
                to="/womens"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiUser />
                <span>Women</span>
              </NavLink>

              <NavLink
                to="/kids"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <FiShoppingBag />
                <span>Kids</span>
              </NavLink>
            </div>
          </section>

          {/* ACCOUNT SECTION */}
          {isLoggedIn && (
            <section className="mobile-discover-section">
              <div className="mobile-section-heading">
                <span className="mobile-section-label">
                  MY ACCOUNT
                </span>

                <span className="mobile-section-caption">
                  Manage your account
                </span>
              </div>

              <div className="mobile-discover-grid">
                <NavLink
                  to="/my-orders"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <FiPackage />
                  <span>My Orders</span>
                </NavLink>

                <NavLink
                  to="/profile"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <FiUser />
                  <span>My Profile</span>
                </NavLink>

                {user?.role === "admin" && (
                  <NavLink
                    to="/admin"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                    className="mobile-admin-link"
                  >
                    <FiShield />
                    <span>Admin Panel</span>
                  </NavLink>
                )}
              </div>
            </section>
          )}

          {/* LOGOUT */}
          {isLoggedIn && (
            <section className="mobile-discover-section">
              <div className="mobile-discover-grid">
                <button
                  type="button"
                  className="mobile-logout-link"
                  onClick={handleLogout}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <FiLogOut />
                  <span>Logout</span>
                </button>
              </div>
            </section>
          )}

        </div>

        {/* DRAWER FOOTER */}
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