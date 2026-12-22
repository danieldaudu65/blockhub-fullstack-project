import { useState } from "react";
import { Link, NavLink } from "react-router";
import "./Navbar.css";

const links = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];



function Navbar({ cartCount, onCartClick }) {
  // true = mobile menu is showing, false = hidden
  const [menuOpen, setMenuOpen] = useState(false);

  

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={() => setMenuOpen(false)}>
          Shop<span>Easy</span>
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {links.map((link) => (
            <NavLink key={link.label} to={link.to} onClick={() => setMenuOpen(false)}>
              {link.label}
            </NavLink>
          ))}
        </nav>



        <div className="nav-actions">
          <button className="cart-btn" onClick={onCartClick} aria-label="Open cart">
            🛒 <span className="cart-count">{cartCount}</span>
          </button>

          <button
            className="menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
