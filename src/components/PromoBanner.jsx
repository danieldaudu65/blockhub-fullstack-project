import "./PromoBanner.css";

function PromoBanner() {
  return (
    <section className="section">
      <div className="container">
        <div className="promo">
          <div className="promo-text">
            <span>Limited time</span>
            <h2>Get 25% off your first order</h2>
            <p>
              Use code <strong>SHOPEASY25</strong> at checkout. Valid on all products
              this month.
            </p>
            <a href="#products" className="btn">Grab the deal</a>
          </div>
          <div className="promo-emoji">🎁</div>
        </div>
      </div>
    </section>
  );
}

export default PromoBanner;
