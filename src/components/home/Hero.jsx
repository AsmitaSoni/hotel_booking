import { Link } from "react-router-dom";
import heroImage from "../../assets/hero.jpg";

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full">

      {/* Background Image */}
      <img
        src={heroImage}
        alt="Luxury Resort"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-16 text-white max-w-4xl">
        
        <h1 className="text-6xl font-light leading-tight mb-6">
          ABSOLUTE PRIVACY,
          <br />
          ENDLESS SERENITY
        </h1>

        <p className="text-lg text-gray-200 mb-8">
          Hidden deep within the rainforest, our private villas offer a sanctuary
          where nature and luxury exist in perfect harmony.
        </p>

        <div className="flex gap-6">
          <Link
            to="/rooms"
            className="px-8 py-3 border border-white rounded-full hover:bg-white hover:text-black transition"
          >
            Explore Villas
          </Link>

          <button className="px-8 py-3 bg-[#C6A969] text-black rounded-full hover:opacity-90 transition">
            Begin Your Journey
          </button>
        </div>

      </div>
    </section>
  );
}
