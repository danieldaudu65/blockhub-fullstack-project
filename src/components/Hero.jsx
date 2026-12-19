import { useState } from "react";
import "./Hero.css";

function Hero() {

  const [openclick, setOpenClick] = useState(false)



  return (
    <section id="home" className="hero">

      {openclick && (
        <div className="modal-overlay" onClick={() => setOpenClick(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setOpenClick(false)}>
              &times;
            </button>
            <h2>🔥 New Season Deals</h2>
            <p>Get up to 30% off gadgets, fashion and home essentials this week only.</p>
            <a
              href="#products"
              className="btn"
              onClick={() => setOpenClick(false)}
            >
              Shop Now
            </a>
          </div >
        </div >
      )
      }
      <div className="container hero-inner">
        <div className="hero-text">
          <span className="hero-badge">🔥 New season deals are live</span>
          <h1>
            Shop smarter, <span>live better.</span>
          </h1>
          <p>
            Quality gadgets, fashion and home essentials at prices that make sense.
            Fast delivery anywhere in Nigeria.
          </p>
          <div className="hero-buttons">
            <a href="#products" className="btn">Shop Now</a>
            <a onClick={() => setOpenClick(true)} className="btn">Click Now</a>
            <a href="#categories" className="btn btn-outline">Browse Categories</a>
          </div>
          <div className="hero-stats">
            <div><strong>10k+</strong><span>Happy customers</span></div>
            <div><strong>500+</strong><span>Products</span></div>
            <div><strong>24h</strong><span>Lagos delivery</span></div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-circle">
            <span className="hero-main">🛍️</span>
            <span className="float f1">🎧</span>
            <span className="float f2">👟</span>
            <span className="float f3">⌚</span>
          </div>
        </div>
      </div>
    </section >
  );
}

export default Hero;
