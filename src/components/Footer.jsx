import { Link } from "react-router";
import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="footer-logo">
            Shop<span>Easy</span>
          </Link>
          <p>Your one-stop shop for quality products at fair prices.</p>
        </div>

        <div>
          <h4>Shop</h4>
          <Link to="/shop">All Products</Link>
          <Link to="/shop?category=Electronics">Electronics</Link>
          <Link to="/shop?category=Fashion">Fashion</Link>
        </div>

        <div>
          <h4>Company</h4>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact Us</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>Lagos, Nigeria</p>
          <p>hello@shopeasy.ng</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {year} ShopEasy. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
