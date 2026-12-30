import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiFilter, FiX } from "react-icons/fi";

import api from "../services/api";
import ProductCard from "../components/product/ProductCard";
import ProductSkeleton from "../components/product/ProductSkeleton";

import "./Products.css";
import "../components/product/ProductSkeleton.css";

const getCategoryFromPath = (pathname) => {
  if (pathname.includes("/mens")) return "Men";
  if (pathname.includes("/womens")) return "Women";
  if (pathname.includes("/kids")) return "Kids";

  return "";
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
  const [filtersOpen, setFiltersOpen] = useState(false);

  const activeCategory = categoryFromPath || selectedCategory;

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await api.get("/products", {
          params: {
            search: debouncedSearch,
          },
        });

        const productData =
          response.data.products || response.data;

        setProducts(
          Array.isArray(productData) ? productData : []
        );
      } catch (err) {
        console.error("Products fetch error:", err);

        setError(
          err.response?.data?.message ||
            "Unable to load products. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [debouncedSearch]);

  // Filter products
  const filteredProducts = products
    .filter((product) => {
      if (!activeCategory) return true;

      return (
        product.category?.toLowerCase() ===
        activeCategory.toLowerCase()
      );
    })
    .filter((product) => {
      const price = Number(product.price);

      if (minPrice !== "" && price < Number(minPrice)) {
        return false;
      }

      if (maxPrice !== "" && price > Number(maxPrice)) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (sort === "low-high") {
        return Number(a.price) - Number(b.price);
      }

      if (sort === "high-low") {
        return Number(b.price) - Number(a.price);
      }

      if (sort === "name") {
        return (a.name || "").localeCompare(b.name || "");
      }

      return 0;
    });

  // Count active filters
  const activeFilterCount = [
    search.trim() !== "",
    selectedCategory !== "" && !categoryFromPath,
    minPrice !== "",
    maxPrice !== "",
    sort !== "",
  ].filter(Boolean).length;

  // Clear filters
  const clearFilters = () => {
    setSearch("");
    setSelectedCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSort("");
  };

  const closeFilters = () => {
    setFiltersOpen(false);
  };

  return (
    <div className="products-page">
      <div className="products-heading">
        <div>
          <h1>
            {categoryFromPath
              ? `${categoryFromPath}'s Collection`
              : "Our Products"}
          </h1>

          <p>Explore our latest collection</p>
        </div>
      </div>

      {/* Toolbar */}
      <div className="products-toolbar">
        <button
          type="button"
          className={`filter-trigger ${
            activeFilterCount > 0 ? "has-active-filters" : ""
          }`}
          onClick={() => setFiltersOpen(true)}
          aria-expanded={filtersOpen}
          aria-controls="product-filter-drawer"
        >
          <FiFilter size={18} />
          <span>Filter & Sort</span>

          {activeFilterCount > 0 && (
            <span className="active-filter-count">
              {activeFilterCount}
            </span>
          )}
        </button>

        <div className="toolbar-right">
          <span className="toolbar-result-count">
            {loading
              ? "Loading..."
              : `${filteredProducts.length} products`}
          </span>

          {activeFilterCount > 0 && (
            <button
              type="button"
              className="toolbar-clear-button"
              onClick={clearFilters}
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Drawer backdrop */}
      {filtersOpen && (
        <div
          className="filter-drawer-backdrop"
          onClick={closeFilters}
        />
      )}

      {/* Filter drawer */}
      <aside
        id="product-filter-drawer"
        className={`product-filters ${
          filtersOpen ? "drawer-open" : ""
        }`}
        aria-hidden={!filtersOpen}
      >
        <div className="filter-drawer-header">
          <div>
            <h2>Filters</h2>
            <p>Refine your product search</p>
          </div>

          <button
            type="button"
            className="filter-close-button"
            onClick={closeFilters}
            aria-label="Close filters"
          >
            <FiX size={22} />
          </button>
        </div>

        <div className="filter-drawer-content">
          {/* Search */}
          <div className="filter-group">
            <label htmlFor="product-search">
              Search Products
            </label>

            <input
              id="product-search"
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Category */}
          {!categoryFromPath && (
            <div className="filter-group">
              <label htmlFor="product-category">
                Category
              </label>

              <select
                id="product-category"
                value={selectedCategory}
                onChange={(e) =>
                  setSelectedCategory(e.target.value)
                }
              >
                <option value="">All Categories</option>
                <option value="Men">Men</option>
                <option value="Women">Women</option>
                <option value="Kids">Kids</option>
              </select>
            </div>
          )}

          {/* Price */}
          <div className="filter-group">
            <label>Price Range</label>

            <div className="price-inputs">
              <input
                type="number"
                min="0"
                placeholder="Min price"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />

              <span>to</span>

              <input
                type="number"
                min="0"
                placeholder="Max price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>
          </div>

          {/* Sort */}
          <div className="filter-group">
            <label htmlFor="product-sort">
              Sort By
            </label>

            <select
              id="product-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="">Default Sorting</option>
              <option value="low-high">
                Price: Low to High
              </option>
              <option value="high-low">
                Price: High to Low
              </option>
              <option value="name">
                Name: A to Z
              </option>
            </select>
          </div>
        </div>

        {/* Drawer footer */}
        <div className="filter-drawer-footer">
          <button
            type="button"
            className="drawer-clear-button"
            onClick={clearFilters}
          >
            Clear All
          </button>

          <button
            type="button"
            className="drawer-apply-button"
            onClick={closeFilters}
          >
            Apply Filters
          </button>
        </div>
      </aside>

      {/* Products */}
      {loading ? (
        <div className="products-grid">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <ProductSkeleton key={item} />
          ))}
        </div>
      ) : error ? (
        <div className="products-error">
          <p>{error}</p>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="no-products">
          <h2>No products found</h2>
          <p>Try changing your search or filters.</p>

          <button
            type="button"
            onClick={clearFilters}
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Products;