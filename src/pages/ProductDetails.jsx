import { useState } from "react";
import { Link, useParams } from "react-router";
import { formatPrice, products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";
import { usePageTitle } from "../components/usePageTitle.js";
import NotFound from "./NotFound.jsx";
import "./ProductDetails.css";

function ProductDetails({ onAddToCart }) {
  // For /product/3, id is "3"
  const { id } = useParams();
  const product = products.find((p) => String(p.id) === id);

  if (!product) return <NotFound />;

  // The key resets the quantity when moving from one product to another
  return <ProductView key={product.id} product={product} onAddToCart={onAddToCart} />;
}

function ProductView({ product, onAddToCart }) {
  usePageTitle(product.name);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  // Same category first, then fill up with other products
  const others = products.filter((p) => p.id !== product.id);
  const related = [
    ...others.filter((p) => p.category === product.category),
    ...others.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  function handleAdd() {
    onAddToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1200);
  }

  return (
    <>
      <section className="section">
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <Link to={`/shop?category=${product.category}`}>{product.category}</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className="details">
            <div className="details-image" style={{ background: product.color }}>
              {product.tag && <span className="product-tag">{product.tag}</span>}
              <span className="details-icon">{product.icon}</span>
            </div>

            <div className="details-info">
              <h1>{product.name}</h1>
              <p className="product-rating">⭐ {product.rating}</p>

              <p className="details-price">
                {formatPrice(product.price)}
                {product.oldPrice && <s>{formatPrice(product.oldPrice)}</s>}
              </p>

              <p className="details-description">{product.description}</p>

              <div className="details-actions">
                <div className="details-qty">
                  <button
                    onClick={() => setQty(qty - 1)}
                    disabled={qty === 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} aria-label="Increase quantity">
                    +
                  </button>
                </div>
                <button className="btn" onClick={handleAdd}>
                  {added ? "Added ✓" : "Add to cart"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section featured">
        <div className="container">
          <h2 className="section-title related-title">You may also like</h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default ProductDetails;
