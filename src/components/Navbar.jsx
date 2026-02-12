import { Link, useNavigate } from "react-router-dom";

export default function Navbar({ onBookNow }) {
  const navigate = useNavigate();

   const handleHomeClick = () => {
    navigate("/");
    setTimeout(() => {
      const section = document.getElementById("home");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

 const handleContactClick = () => {
    navigate("/");
    setTimeout(() => {
      const section = document.getElementById("contact");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleRoomsClick = () => {
    navigate("/");
    setTimeout(() => {
      const section = document.getElementById("rooms");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-10 py-6 flex justify-between items-center 
                    bg-black/40 backdrop-blur-md text-white">

      <Link to="/" className="text-2xl font-semibold tracking-wide">
        LuxuryStay
      </Link>

      <div className="space-x-8 hidden md:flex">
        <Link to="/" className="hover:text-luxury-sand transition">
          Home
        </Link>

        <button
          onClick={handleRoomsClick}
          className="hover:text-luxury-sand transition"
        >
          Rooms
        </button>

        <Link to="/about" className="hover:text-luxury-sand transition">
          About
        </Link>

        <Link to="/contact" className="hover:text-luxury-sand transition">
          <button
  onClick={handleContactClick}
  className="hover:text-luxury-sand transition"
>
  Contact
</button>
        </Link>
      </div>

      <button
        onClick={onBookNow}
        className="border border-white px-6 py-2 rounded-full 
                   hover:bg-luxury-sand hover:text-black transition"
      >
        Book Now
      </button>
    </nav>
  );
}
