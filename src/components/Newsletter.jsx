import { useState } from "react";
import "./Newsletter.css";

function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  function handleSubmit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!email) return;
    setSubscribed(true);
    setEmail("");
  }

  return (
    <section id="newsletter" className="section newsletter">
      <div className="container newsletter-inner">
        <h2 className="section-title">Stay in the loop</h2>
        <p className="section-subtitle">
          Get new arrivals and exclusive deals straight to your inbox.
        </p>

        {subscribed ? (
          <p className="success">🎉 Thanks for subscribing! Check your inbox soon.</p>
        ) : (
          <form className="newsletter-form" onSubmit={handleSubmit}>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button type="submit" className="btn">Subscribe</button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Newsletter;
