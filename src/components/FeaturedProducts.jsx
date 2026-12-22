import { Link } from "react-router";
import { products } from "../data/products.js";
import ProductCard from "./ProductCard.jsx";
import "./FeaturedProducts.css";

// The home page shows a few products; the Shop page has them all
const featured = products.slice(0, 4);

function FeaturedProducts({ onAddToCart }) {
  return (
    <section id="products" className="section featured">
      <div className="container">
        <h2 className="section-title">Featured Products</h2>
        <p className="section-subtitle">Hand-picked favourites our customers love</p>

        <div className="product-grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
        </div>

        <div className="view-all">
          <Link to="/shop" className="btn btn-outline">View all products</Link>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
