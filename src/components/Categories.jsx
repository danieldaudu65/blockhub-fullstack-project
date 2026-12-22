import { Link } from "react-router";
import { categories } from "../data/products.js";
import "./Categories.css";

function Categories() {
  return (
    <section id="categories" className="section categories">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Tap a category to see its products</p>

        <div className="category-grid">
          {categories.map((cat) => (
            <Link key={cat.id} to={`/shop?category=${cat.name}`} className="category-card">
              <span className="category-icon" style={{ background: cat.color }}>
                {cat.icon}
              </span>
              <h3>{cat.name}</h3>
              <p>{cat.items} items</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
