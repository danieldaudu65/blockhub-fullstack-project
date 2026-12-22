import { useState } from "react";
import { useSearchParams } from "react-router";
import { categories, products } from "../data/products.js";
import PageHeader from "../components/PageHeader.jsx";
import ProductCard from "../components/ProductCard.jsx";
import { usePageTitle } from "../components/usePageTitle.js";
import "./Shop.css";

const filters = ["All", ...categories.map((cat) => cat.name)];

const sorters = {
  featured: () => 0, // keep the original order
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

function Shop({ onAddToCart }) {
  usePageTitle("Shop");

  // The category lives in the URL (/shop?category=Fashion) so it can be linked to
  const [params, setParams] = useSearchParams();
  const requested = params.get("category");
  const category = filters.includes(requested) ? requested : "All";

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("featured");

  const visible = products
    .filter((p) => category === "All" || p.category === category)
    .filter((p) => p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .sort(sorters[sort]);

  function chooseCategory(name) {
    setParams(name === "All" ? {} : { category: name });
  }

  return (
    <>
      <PageHeader title="Shop" subtitle="Browse everything, or narrow it down by category." />

      <section className="section shop">
        <div className="container">
          <div className="shop-tools">
            <input
              type="search"
              placeholder="Search products"
              aria-label="Search products"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select
              aria-label="Sort products"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="low">Price: low to high</option>
              <option value="high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>

          <div className="shop-filters">
            {filters.map((name) => (
              <button
                key={name}
                className={name === category ? "filter-pill active" : "filter-pill"}
                aria-pressed={name === category}
                onClick={() => chooseCategory(name)}
              >
                {name}
              </button>
            ))}
          </div>

          {visible.length > 0 ? (
            <div className="product-grid">
              {visible.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
              ))}
            </div>
          ) : (
            <p className="empty">No products match. Try another search or category.</p>
          )}
        </div>
      </section>
    </>
  );
}

export default Shop;
