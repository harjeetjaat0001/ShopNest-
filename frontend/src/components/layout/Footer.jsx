import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiLinkedin,
  FiArrowUpRight,
  FiShoppingBag,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Brand Section */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <span className="footer-logo-icon">
              <FiShoppingBag />
            </span>
            <span>
              Shop<span className="footer-logo-orange">Nest</span>
            </span>
          </Link>

          <p className="footer-description">
            Discover a better way to shop. Explore quality products,
            great styles and everyday essentials at ShopNest.
          </p>

          <div className="footer-social">
            <h3>Follow Us</h3>

            <div className="footer-social-icons">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <FiInstagram />
              </a>

              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                <FiFacebook />
              </a>

              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FiLinkedin />
              </a>

              <a
                href="https://www.whatsapp.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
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
            <span>support@shopnest.com</span>
          </p>

          <p>
            <FiPhone />
            <span>Customer Support</span>
          </p>

          <p>
            <FiMapPin />
            <span>India</span>
          </p>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} <strong>ShopNest</strong>.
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