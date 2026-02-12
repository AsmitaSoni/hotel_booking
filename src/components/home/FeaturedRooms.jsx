import { useNavigate } from "react-router-dom";
import deluxe from "../../assets/deluxe.jpg";
import executive from "../../assets/executive.jpg";
import presidential from "../../assets/presidential.jpg";

export default function FeaturedRooms() {
  const navigate = useNavigate();

  const rooms = [
    {
      title: "Deluxe Room",
      type: "deluxe",
      price: "₹4999 / night",
      img: deluxe,
    },
    {
      title: "Executive Suite",
      type: "executive",
      price: "₹7999 / night",
      img: executive,
    },
    {
      title: "Presidential Suite",
      type: "presidential",
      price: "₹14999 / night",
      img: presidential,
    },
  ];

  const handleViewDetails = (roomType) => {
    navigate(`/rooms/${roomType}`);
  };

  return (
    <section id="rooms" className="bg-[#f3ece4] py-24 px-6">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-[#4b2e2b] mb-4">
          Our Signature Suites
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Indulge in handcrafted luxury spaces designed for ultimate comfort.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {rooms.map((room, index) => (
          <div
            key={index}
            className="group relative rounded-2xl overflow-hidden shadow-lg"
          >
            <img
              src={room.img}
              alt={room.title}
              className="h-[400px] w-full object-cover group-hover:scale-110 transition duration-700"
            />

            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition duration-500"></div>

            <div className="absolute bottom-8 left-6 text-white">
              <h3 className="text-2xl font-semibold mb-1">
                {room.title}
              </h3>
              <p className="text-sm opacity-90 mb-4">
                {room.price}
              </p>

              <button
                onClick={() => handleViewDetails(room.type)}
                className="bg-[#c6a96d] hover:bg-[#a8834d] text-black px-6 py-2 rounded-full text-sm transition"
              >
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
