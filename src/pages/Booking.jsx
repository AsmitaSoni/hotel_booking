import { useLocation } from "react-router-dom";
import { useState } from "react";

export default function Booking() {
  const location = useLocation();
  const hotel = location.state;
  const [showModal, setShowModal] = useState(false);

  if (!hotel) {
    return (
      <div className="pt-40 text-center text-xl">
        No hotel selected.
      </div>
    );
  }

  const handleConfirm = () => {
    console.log("Button Clicked");
    setShowModal(true);
  };

  return (
    <>
      <section className="bg-[#f3ece4] min-h-screen pt-32 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-10">

          <h2 className="text-3xl font-semibold text-[#4b2e2b] mb-6 text-center">
            Confirm Your Booking
          </h2>

          <img
            src={hotel.image}
            alt={hotel.name}
            className="h-64 w-full object-cover rounded-xl mb-6"
          />

          <h3 className="text-2xl font-semibold text-[#4b2e2b]">
            {hotel.name}
          </h3>

          <p className="text-gray-600 mt-2">{hotel.location}</p>

          <p className="text-yellow-600 mt-2">⭐ {hotel.rating}</p>

          <p className="mt-2 font-medium">{hotel.price}</p>

          <button
            onClick={handleConfirm}
            className="mt-8 w-full bg-[#c6a96d] hover:bg-[#a8834d] text-black py-3 rounded-full transition text-lg"
          >
            Confirm Booking
          </button>

        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-[9999]">
          <div className="bg-white rounded-2xl p-8 max-w-md w-[90%] text-center shadow-2xl">

            <h3 className="text-2xl font-semibold text-[#4b2e2b] mb-4">
              Booking Confirmed 🎉
            </h3>

            <p className="text-gray-600 mb-6">
              Your stay at <b>{hotel.name}</b> is confirmed.
            </p>

            <button
              onClick={() => setShowModal(false)}
              className="bg-[#c6a96d] hover:bg-[#a8834d] text-black px-6 py-2 rounded-full"
            >
              Close
            </button>

          </div>
        </div>
      )}
    </>
  );
}
