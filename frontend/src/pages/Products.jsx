
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../services/api";
import ProductCard from "../components/product/ProductCard";
import "./Products.css";
import ProductSkeleton from "../components/product/ProductSkeleton";
import "../components/product/ProductSkeleton.css";

const getCategoryFromPath = (pathname) => {
  const categories = {
    "/mens": "Men",
    "/womens": "Women",
    "/kids": "Kids",
  };

  return categories[pathname] || "";
};

const Products = () => {
  const location = useLocation();

  const categoryFromPath = getCategoryFromPath(location.pathname);

  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sort, setSort] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const activeCategory = categoryFromPath || selectedCategory;

  // Debounced Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search.trim());
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Products
  useEffect(() => {
    let isMounted = true;

    const fetchProducts = async () => {
      try {
        const response = await api.get("/products", {
          params: {
            search: debouncedSearch || undefined,
          },
        });

        const productData = response.data.products || response.data;

        if (isMounted) {
          setProducts(Array.isArray(productData) ? productData : []);
          setError("");
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Products load nahi hue."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      isMounted = false;
    };
  }, [debouncedSearch]);

  // Category, Price Filtering and Sorting
  const filteredProducts = products
    .filter((product) => {
      const productCategory = String(product.category || "")
        .trim()
        .toLowerCase();

      const selected = activeCategory.trim().toLowerCase();

      const matchesCategory =
        !selected || productCategory === selected;

      const price = Number(product.price);

      const matchesMin =
        minPrice === "" || price >= Number(minPrice);

      const matchesMax =
        maxPrice === "" || price <= Number(maxPrice);

      return matchesCategory && matchesMin && matchesMax;
    })
    .sort((a, b) => {
      if (sort === "low-high") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high-low") {
        return Number(b.price) - Number(a.price);
      }

      if (sort === "name") {
        return a.name.localeCompare(b.name);
      }

      return 0;
    });

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
  };

  return (
    <main className="products-page">
      <h1>
        {categoryFromPath
          ? `${categoryFromPath} Products`
          : "Our Products"}
      </h1>

      <p className="products-subtitle">
        Explore the ShopNest collection
      </p>

      <div className="product-filters">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={activeCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          disabled={Boolean(categoryFromPath)}
        >
          <option value="">All Categories</option>
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
          <option value="Electronics">Electronics</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input
          type="number"
          min="0"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          min="0"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>

        <button
          type="button"
          onClick={clearFilters}
          className="clear-filters-button"
        >
          Clear Filters
        </button>
      </div>

     {loading && <ProductSkeleton />}

      {!loading && error && (
        <p className="products-error">{error}</p>
      )}

      {!loading && !error && (
        <>
          <p className="products-count">
            {filteredProducts.length} products found
          </p>

          {filteredProducts.length > 0 ? (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                />
              ))}
            </div>
          ) : (
            <p className="empty-products">
              No products found.
            </p>
          )}
        </>
      )}
    </main>
  );
};

export default Products;
