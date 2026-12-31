
import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";

import {
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiLogOut,
  FiMenu,
  FiX,
  FiShoppingBag,
  FiShield,
  FiPackage,
  FiHome,
  FiSun,
  FiMoon,
} from "react-icons/fi";

import useTheme from "../../context/useTheme";
import { useShop } from "../../context/useShop";
import { useAuth } from "../../context/useAuth";

import "./Navbar.css";

const Navbar = () => {
 const { cartCount, wishlist = [] } = useShop();
  const { user, isLoggedIn, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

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
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/products">Shop</NavLink>
          <NavLink to="/mens">Men</NavLink>
          <NavLink to="/womens">Women</NavLink>
          <NavLink to="/kids">Kids</NavLink>
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="navbar-actions">

          {/* DESKTOP ACCOUNT */}
          <div className="desktop-account-actions">
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="navbar-user">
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

                <Link
                  to="/wishlist"
                  className="navbar-action-button"
                >
                  <FiHeart />
                  <span>Wishlist ({wishlist.length})</span>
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

          {/* THEME TOGGLE */}
          <button
            type="button"
            className="theme-toggle-button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? "Enable dark theme"
                : "Enable light theme"
            }
            title={theme === "light" ? "Dark mode" : "Light mode"}
          >
            {theme === "light" ? <FiMoon /> : <FiSun />}
          </button>

          {/* NAVBAR WISHLIST */}
          <Link
            to="/wishlist"
            className="navbar-wishlist-button"
            title="Wishlist"
            aria-label="Open Wishlist"
          >
            <FiHeart />

            {isLoggedIn && wishlist.length > 0 && (
              <span className="wishlist-count">
                {wishlist.length > 99 ? "99+" : wishlist.length}
              </span>
            )}
          </Link>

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

      {/* MOBILE DRAWER */}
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

        <div className="mobile-drawer-content">

          {/* MY ACCOUNT */}
          <section className="mobile-account-section">
            <div className="mobile-section-heading">
              <span className="mobile-section-label">
                MY ACCOUNT
              </span>

              <span className="mobile-section-caption">
                Manage your account
              </span>
            </div>

            <div className="mobile-account-grid">
              {isLoggedIn ? (
                <>
                  <NavLink
                    to="/profile"
                    className="mobile-account-card"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="mobile-account-card-icon">
                      <FiUser />
                    </span>
                    <span>Profile</span>
                  </NavLink>

                  <NavLink
                    to="/my-orders"
                    className="mobile-account-card"
                    onClick={closeMenu}
                    tabIndex={menuOpen ? 0 : -1}
                  >
                    <span className="mobile-account-card-icon">
                      <FiPackage />
                    </span>
                    <span>My Orders</span>
                  </NavLink>

                  {user?.role === "admin" && (
                    <NavLink
                      to="/admin"
                      className="mobile-account-card"
                      onClick={closeMenu}
                      tabIndex={menuOpen ? 0 : -1}
                    >
                      <span className="mobile-account-card-icon">
                        <FiShield />
                      </span>
                      <span>Admin</span>
                    </NavLink>
                  )}
                </>
              ) : (
                <NavLink
                  to="/login"
                  className="mobile-account-card"
                  onClick={closeMenu}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  <span className="mobile-account-card-icon">
                    <FiUser />
                  </span>
                  <span>Login</span>
                </NavLink>
              )}
            </div>
          </section>

          {/* DISCOVER */}
          <section className="mobile-discover-section">
            <div className="mobile-section-heading">
              <span className="mobile-section-label">
                DISCOVER
              </span>

              <span className="mobile-section-caption">
                Explore our collections
              </span>
            </div>

            <div className="mobile-navigation-list">
              <NavLink
                to="/"
                end
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon">
                  <FiHome />
                </span>
                <span className="mobile-nav-text">Home</span>
                <FiChevron />
              </NavLink>

              <NavLink
                to="/products"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon">
                  <FiShoppingBag />
                </span>
                <span className="mobile-nav-text">Shop All</span>
                <FiChevron />
              </NavLink>

              <NavLink
                to="/mens"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon">
                  <FiUser />
                </span>
                <span className="mobile-nav-text">Men</span>
                <FiChevron />
              </NavLink>

              <NavLink
                to="/womens"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon">
                  <FiUser />
                </span>
                <span className="mobile-nav-text">Women</span>
                <FiChevron />
              </NavLink>

              <NavLink
                to="/kids"
                onClick={closeMenu}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-nav-icon">
                  <FiShoppingBag />
                </span>
                <span className="mobile-nav-text">Kids</span>
                <FiChevron />
              </NavLink>
            </div>
          </section>

          {/* LOGOUT */}
          {isLoggedIn && (
            <button
              type="button"
              className="mobile-logout-link"
              onClick={handleLogout}
              tabIndex={menuOpen ? 0 : -1}
            >
              <FiLogOut />
              <span>Logout</span>
            </button>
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

// Small reusable chevron icon
const FiChevron = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m9 18 6-6-6-6" />
  </svg>
);

export default Navbar;
