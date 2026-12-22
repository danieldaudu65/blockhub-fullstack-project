import { Link } from "react-router";
import PageHeader from "../components/PageHeader.jsx";
import { usePageTitle } from "../components/usePageTitle.js";
import "./About.css";

const values = [
  { icon: "✅", title: "Quality products", text: "Gadgets, fashion and home essentials we are happy to put our name on." },
  { icon: "💰", title: "Fair prices", text: "Prices that make sense, shown clearly in Naira." },
  { icon: "🚚", title: "Fast delivery", text: "We deliver anywhere in Nigeria, with 24-hour delivery in Lagos." },
];

function About() {
  usePageTitle("About");

  return (
    <>
      <PageHeader
        title="About ShopEasy"
        subtitle="Your one-stop shop for quality products at fair prices."
      />

      <section className="section">
        <div className="container about-story">
          <div>
            <h2>Shopping should be easy</h2>
            <p>
              ShopEasy is an online store based in Lagos. We bring electronics, fashion,
              home, beauty and sports together in one place, so you spend less time
              searching and more time enjoying what you bought.
            </p>
            <Link to="/shop" className="btn">Start shopping</Link>
          </div>
          <div className="about-visual">🛍️</div>
        </div>
      </section>

      <section className="section about-values">
        <div className="container">
          <h2 className="section-title">What you can expect</h2>
          <div className="values-grid">
            {values.map((value) => (
              <div key={value.title} className="value">
                <span className="value-icon">{value.icon}</span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
