
import { Link } from "react-router-dom";
import "./Home.css";

const Home = () => {
  return (
    <main>
      <section className="hero">
        <div className="hero-content">
          <p className="hero-tag">NEW COLLECTION 2026</p>

          <h1>Discover Your<br />Own Style</h1>

          <p>
            Explore the latest fashion trends and find
            something that matches your style.
          </p>

          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?w=900"
            alt="Fashion collection"
          />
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
