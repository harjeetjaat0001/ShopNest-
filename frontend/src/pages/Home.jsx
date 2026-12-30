
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/product/ProductCard";
import ProductSkeleton from "../components/product/ProductSkeleton";
import "./Home.css";
import "../components/product/ProductSkeleton.css";

const HERO_SLIDES = [
  {
    src: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=1600",
    alt: "Fashion collection",
    titleLine1: "Discover Your",
    titleLine2: "Own Style",
    description:
      "Explore the latest fashion trends and find something that matches your style.",
  },
  {
    src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600",
    alt: "Women 2026 collection",
    titleLine1: "Effortless",
    titleLine2: "Streetwear",
    description:
      "Fresh silhouettes, modern textures, and everyday essentials for 2026.",
  },
  {
    src: "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=1600",
    alt: "Men 2026 collection",
    titleLine1: "Sharp Tailoring,",
    titleLine2: "Daily Comfort",
    description:
      "Curated pieces designed to transition cleanly from work to weekend.",
  },
];

const Home = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const touchStartX = useRef(null);
  const isSwipingRef = useRef(false);

  useEffect(() => {
    const timer = setInterval(() => {
      if (isSwipingRef.current) return;

      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fetchFeaturedProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products");

        const productData =
          response.data.products || response.data;

        setProducts(
          Array.isArray(productData) ? productData.slice(0, 8) : []
        );
      } catch (err) {
        console.error("Featured products fetch error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load featured products."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchFeaturedProducts();
  }, []);

  const handlePrev = () => {
    setSlideIndex(
      (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
    );
  };

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    isSwipingRef.current = true;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;

    const diff = e.changedTouches[0].clientX - touchStartX.current;

    if (Math.abs(diff) > 50) {
      if (diff > 0) handlePrev();
      else handleNext();
    }

    touchStartX.current = null;
    isSwipingRef.current = false;
  };

  const currentSlide = HERO_SLIDES[slideIndex];

  return (
    <main>
      <section
        className="hero hero-slider-frame"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="hero-slides-stack">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIndex;

            return (
              <img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                decoding="async"
                aria-hidden={!isActive}
                className={isActive ? "hero-slide is-active" : "hero-slide"}
              />
            );
          })}
        </div>

        <div className="hero-gradient-overlay" aria-hidden="true" />

        <div className="hero-content">
          <p className="hero-tag">NEW COLLECTION 2026</p>

          <h1 className="hero-title">
            {currentSlide.titleLine1}
            <br />
            {currentSlide.titleLine2}
          </h1>

          <p className="hero-description">{currentSlide.description}</p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>

        <button
          type="button"
          className="slider-arrow slider-prev"
          onClick={handlePrev}
          aria-label="Previous slide"
        >
          ‹
        </button>

        <button
          type="button"
          className="slider-arrow slider-next"
          onClick={handleNext}
          aria-label="Next slide"
        >
          ›
        </button>

        <div className="slider-dots" role="tablist" aria-label="Hero slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={idx === slideIndex}
              className={idx === slideIndex ? "slider-dot active" : "slider-dot"}
              onClick={() => setSlideIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      <section className="categories-section">
        <h2>Shop By Category</h2>
        <p>Find your perfect style</p>

        <div className="category-grid">
          <Link to="/mens" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1617137968427-85924c800a22?w=600"
              alt="Men fashion"
            />
            <h3>Men</h3>
          </Link>

          <Link to="/womens" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
              alt="Women fashion"
            />
            <h3>Women</h3>
          </Link>

          <Link to="/kids" className="category-card">
            <img
              src="https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=600"
              alt="Kids fashion"
            />
            <h3>Kids</h3>
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="featured-heading">
          <div>
            <span>HANDPICKED FOR YOU</span>
            <h2>Featured Products</h2>
            <p>Explore our latest collection</p>
          </div>

          <Link to="/products" className="featured-view-all">
            View All
          </Link>
        </div>

        {loading ? (
          <div className="featured-grid">
            {[1, 2, 3, 4].map((item) => (
              <ProductSkeleton key={item} />
            ))}
          </div>
        ) : error ? (
          <div className="featured-message">
            <p>{error}</p>
          </div>
        ) : products.length === 0 ? (
          <div className="featured-message">
            <p>No products available right now.</p>
          </div>
        ) : (
          <div className="featured-grid">
            {products.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
              />
            ))}
          </div>
        )}
      </section>

      <section className="home-promo">
        <div>
          <p>SHOPNEST EXCLUSIVE</p>
          <h2>Upgrade Your Everyday Style</h2>
          <Link to="/products">Explore Collection</Link>
        </div>
      </section>
    </main>
  );
};

export default Home;
