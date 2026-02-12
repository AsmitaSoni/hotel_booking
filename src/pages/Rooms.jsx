import { Link } from "react-router-dom";

const rooms = [
  { id: 1, name: "Deluxe Room", price: 4999 },
  { id: 2, name: "Executive Suite", price: 7999 },
  { id: 3, name: "Presidential Suite", price: 14999 },
];

export default function Rooms() {
  return (
    <div id="rooms" className="py-16 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold text-center mb-12">
        Our Rooms
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {rooms.map((room) => (
          <div
            key={room.id}
            className="bg-white shadow-lg rounded-xl p-6 text-center hover:shadow-2xl transition"
          >
            <h3 className="text-2xl font-semibold mb-4">
              {room.name}
            </h3>
            <p className="mb-4 text-gray-600">
              ₹{room.price} / night
            </p>
            <Link
              to={`/rooms/${room.id}`}
              className="text-blue-600 font-semibold hover:underline"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
