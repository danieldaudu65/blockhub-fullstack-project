import { products } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import "./FeaturedProducts.css";

function FeaturedProducts({ activeCategory, onShowAll, onAddToCart }) {
  // Show everything, or only the products in the chosen category
  const visible =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="section featured">
      <div className="container">
        <h2 className="section-title">
          {activeCategory === "All" ? "Featured Products" : activeCategory}
        </h2>
        <p className="section-subtitle">Hand-picked favourites our customers love</p>

        {activeCategory !== "All" && (
          <div className="filter-bar">
            <button className="btn btn-outline" onClick={onShowAll}>
              ← Show all products
            </button>
          </div>
          
        )}



        {visible.length > 0 ? (
          <div className="product-grid">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        ) : (
          <p className="empty">No products in this category yet. Check back soon!</p>
        )}
      </div>
    </section>
  );
}

export default FeaturedProducts;
