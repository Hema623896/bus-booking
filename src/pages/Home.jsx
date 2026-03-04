import Navbar from "../components/Navbar";
import HeroSearch from "../components/HeroSearch";
import OffersCarousel from "../components/OffersCarousel";
import PopularRoutes from "../components/PopularRoutes";
import WhyChooseUs from "../components/WhyChooseUs";
import Testimonials from "../components/Testimonials";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <HeroSearch />
      <OffersCarousel />
      <PopularRoutes />
      <WhyChooseUs />
      <Testimonials />
      <Footer />
    </>
  );
}