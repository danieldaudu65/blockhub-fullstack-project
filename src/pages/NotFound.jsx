import { Link } from "react-router";
import { usePageTitle } from "../components/usePageTitle.js";

function NotFound() {
  usePageTitle("Page not found");

  return (
    <section className="section">
      <div className="container">
        <h1 className="section-title">Page not found</h1>
        <p className="section-subtitle">
          That page or product doesn't exist. <Link to="/shop"><u>Go to the shop</u></Link>
        </p>
      </div>
    </section>
  );
}

export default NotFound;
