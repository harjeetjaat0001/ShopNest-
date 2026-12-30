import { Link, useNavigate } from "react-router-dom";
import {
  FiArrowLeft,
  FiArrowRight,
  FiHome,
  FiShoppingBag,
  FiSearch,
} from "react-icons/fi";

import "./NotFound.css";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main className="not-found-page">
      <div className="not-found-container">

        {/* Illustration */}
        <div className="not-found-illustration">
          <div className="not-found-circle circle-one"></div>
          <div className="not-found-circle circle-two"></div>

          <div className="not-found-bag">
            <FiShoppingBag />
          </div>

          <span className="not-found-floating floating-one">
            <FiSearch />
          </span>

          <span className="not-found-floating floating-two">
            ?
          </span>

          <span className="not-found-floating floating-three">
            !
          </span>
        </div>

        {/* Error Content */}
        <div className="not-found-content">

          <span className="not-found-label">
            ERROR 404
          </span>

          <h1>
            Page Not <span>Found!</span>
          </h1>

          <p>
            Looks like this page has gone missing.
            The link may be broken, or the page may
            have been moved to another location.
          </p>

          <div className="not-found-actions">

            <Link to="/" className="not-found-home-button">
              <FiHome />
              Back to Home
              <FiArrowRight />
            </Link>

            <Link
              to="/products"
              className="not-found-shop-button"
            >
              <FiShoppingBag />
              Explore Products
            </Link>

          </div>

          <button
            type="button"
            className="not-found-back-button"
            onClick={() => navigate(-1)}
          >
            <FiArrowLeft />
            Go Back to Previous Page
          </button>

        </div>

        {/* Bottom Branding */}
        <div className="not-found-brand">
          <span>Shop</span>Nest
          <span className="not-found-brand-dot">.</span>
        </div>

      </div>
    </main>
  );
};

export default NotFound;