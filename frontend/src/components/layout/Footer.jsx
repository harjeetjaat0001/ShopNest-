
import { Link } from "react-router-dom";
import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <h2>Shop<span>Nest</span></h2>
          <p>Your style, your choice. Shop smarter with ShopNest.</p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home</Link>
          <Link to="/products">Shop</Link>
          <Link to="/cart">My Cart</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/mens">Men</Link>
          <Link to="/womens">Women</Link>
          <Link to="/kids">Kids</Link>
        </div>

        <div className="footer-social">
          <h3>Follow Us</h3>
          <div>
            <a href="https://facebook.com" aria-label="Facebook"><FiFacebook /></a>
            <a href="https://instagram.com" aria-label="Instagram"><FiInstagram /></a>
            <a href="https://twitter.com" aria-label="Twitter"><FiTwitter /></a>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 ShopNest. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
