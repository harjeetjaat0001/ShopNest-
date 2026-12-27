
import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiArrowUpRight,
  FiShoppingBag,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            Shop<span>Nest</span>
            <FiShoppingBag />
          </Link>

          <p>
            Discover a better way to shop. Explore quality products,
            great styles and everyday essentials at ShopNest.
          </p>

          <div className="footer-social">
            <h3>Follow Us</h3>
            <div className="footer-social-icons">
              <a href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook">
                <FiFacebook />
              </a>

              <a href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram">
                <FiInstagram />
              </a>

              <a href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-links">
          <h3>Quick Links</h3>
          <Link to="/">Home <FiArrowUpRight /></Link>
          <Link to="/products">Shop <FiArrowUpRight /></Link>
          <Link to="/cart">My Cart <FiArrowUpRight /></Link>
          <Link to="/login">Login <FiArrowUpRight /></Link>
        </div>

        {/* Categories */}
        <div className="footer-links">
          <h3>Categories</h3>
          <Link to="/mens">Men <FiArrowUpRight /></Link>
          <Link to="/womens">Women <FiArrowUpRight /></Link>
          <Link to="/kids">Kids <FiArrowUpRight /></Link>
        </div>

        {/* Contact */}
        <div className="footer-contact">
          <h3>Get In Touch</h3>

          <p>
            <FiMail />
            support@shopnest.com
          </p>

          <p>
            <FiPhone />
            Customer Support
          </p>

          <p>
            <FiMapPin />
            India
          </p>
        </div>

      </div>

      {/* Bottom */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} ShopNest.
          All rights reserved.
        </p>

        <div className="footer-bottom-links">
          <Link to="/products">Explore Products</Link>
          <Link to="/">Back to Home</Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
