import "./Footer.css";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a href="#home" className="footer-logo">
            Shop<span>Easy</span>
          </a>
          <p>Your one-stop shop for quality products at fair prices.</p>
        </div>

        <div>
          <h4>Shop</h4>
          <a href="#categories">Categories</a>
          <a href="#products">Products</a>
          <a href="#home">New Arrivals</a>
        </div>

        <div>
          <h4>Help</h4>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Shipping</a>
          <a href="#contact">Returns</a>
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
