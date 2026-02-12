import { useParams, useNavigate } from "react-router-dom";

export default function RoomDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const hotels = [
    {
      name: "Mayfair Lagoon",
      location: "Bhubaneswar",
      rating: 4.8,
      price: "₹8999 / night",
      image:
        "https://images.unsplash.com/photo-1566073771259-6a8506099945",
    },
    {
      name: "Swosti Premium",
      location: "Bhubaneswar",
      rating: 4.5,
      price: "₹6999 / night",
      image:
        "https://images.unsplash.com/photo-1590490360182-c33d57733427",
    },
    {
      name: "The Crown",
      location: "Bhubaneswar",
      rating: 4.6,
      price: "₹7999 / night",
      image:
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32",
    },
    {
      name: "Toshali Sands",
      location: "Puri",
      rating: 4.4,
      price: "₹5999 / night",
      image:
        "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    },
    {
      name: "Hotel Pushpak",
      location: "Bhubaneswar",
      rating: 4.2,
      price: "₹4999 / night",
      image:
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa",
    },
  ];

  return (
    <section className="bg-[#f3ece4] py-24 px-6 min-h-screen">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-semibold text-[#4b2e2b] mb-12 text-center">
          Available {id?.charAt(0).toUpperCase() + id?.slice(1)} Rooms
        </h2>

        <div className="grid md:grid-cols-2 gap-10">
          {hotels.map((hotel, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-lg overflow-hidden"
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                className="h-[250px] w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-semibold text-[#4b2e2b]">
                  {hotel.name}
                </h3>

                <p className="text-gray-600 mt-1">
                  {hotel.location}
                </p>

                <p className="text-yellow-600 mt-2">
                  ⭐ {hotel.rating}
                </p>

                <p className="mt-2 font-medium">
                  {hotel.price}
                </p>

                <div className="mt-6 flex justify-center sm:justify-start">
                  <button
                    onClick={() => navigate("/booking", { state: hotel })}
                    className="
                      w-full sm:w-auto
                      px-8 py-3
                      bg-[#c6a96d] hover:bg-[#a8834d]
                      text-black
                      rounded-full
                      transition-all duration-300
                      font-medium
                      text-sm sm:text-base
                      active:scale-95
                    "
                  >
                    Book Now
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
