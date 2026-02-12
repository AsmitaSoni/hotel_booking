import Hero from "../components/home/Hero";
import BookingBar from "../components/home/BookingBar";
import FeaturedRooms from "../components/home/FeaturedRooms";
import Amenities from "../components/home/Amenities";
import Testimonials from "../components/home/Testimonials";
import Footer from "../components/Footer";


export default function Home() {
  return (
    <div id="home" className="bg-gray-50">
      <Hero />
      <FeaturedRooms />
      <Amenities />
      <Testimonials />
        <Footer />
    </div>
  );
}
