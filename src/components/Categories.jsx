import { categories } from "../data/products.js";
import "./Categories.css";

function Categories({ active, onSelect }) {
  return (
    <section id="categories" className="section categories">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <p className="section-subtitle">Tap a category to filter the products below</p>

        <div className="category-grid">
          {categories.map((cat) => (
            <a
              key={cat.id}
              href="#products"
              className={active === cat.name ? "category-card active" : "category-card"}
              onClick={() => onSelect(cat.name)}
            >
              <span className="category-icon" style={{ background: cat.color }}>
                {cat.icon}
              </span>
              <h3>{cat.name}</h3>
              <p>{cat.items} items</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Categories;
