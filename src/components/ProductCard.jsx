import { useState } from "react";
import { formatPrice } from "../data/products.js";
import "./ProductCard.css";

function ProductCard({ product, onAddToCart }) {
  // Shows "Added ✓" for a moment after clicking
  const [added, setAdded] = useState(false);

  function handleAdd() {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <div className="product-card">
      <div className="product-image" style={{ background: product.color }}>
        {product.tag && <span className="product-tag">{product.tag}</span>}
        <span className="product-icon">{product.icon}</span>
      </div>

      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-rating">⭐ {product.rating}</p>

        <div className="product-bottom">
          <div>
            <span className="product-price">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="product-old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button className={added ? "add-btn added" : "add-btn"} onClick={handleAdd}>
            {added ? "Added ✓" : "+ Add"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
