import Hero from "../components/home/Hero";
import ServiceHighlights from "../components/home/ServiceHighlights";
import FeaturedMeals from "../components/home/FeaturedMeals";
import CateringPromo from "../components/home/CateringPromo";
import AboutReviews from "../components/home/AboutReviews";

function Home() {
  return (
    <>
      <Hero />
      <ServiceHighlights />
      <FeaturedMeals />
      <CateringPromo />
      <AboutReviews />
    </>
  );
}

export default Home;
