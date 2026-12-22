import Hero from "../components/Hero.jsx";
import Categories from "../components/Categories.jsx";
import FeaturedProducts from "../components/FeaturedProducts.jsx";
import PromoBanner from "../components/PromoBanner.jsx";
import Newsletter from "../components/Newsletter.jsx";
import { usePageTitle } from "../components/usePageTitle.js";

function Home({ onAddToCart }) {
  usePageTitle("Shop smarter");

  return (
    <>
      <Hero />
      <Categories />
      <FeaturedProducts onAddToCart={onAddToCart} />
      <PromoBanner />
      <Newsletter />
    </>
  );
}

export default Home;
