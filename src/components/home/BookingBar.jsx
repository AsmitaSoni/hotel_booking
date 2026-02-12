import { useState } from "react";

export default function BookingBar() {

  const [location, setLocation] = useState("");
  const [priceRange, setPriceRange] = useState("");
  const [guests, setGuests] = useState("");
  const [results, setResults] = useState([]);
  const [bookedHotel, setBookedHotel] = useState(null);

  const hotels = [

  // ================= BHUBANESWAR =================
  {
    id: 1,
    name: "Royal Crown Bhubaneswar",
    location: "bhubaneswar",
    price: 4500,
    guests: 2,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32"
  },
  {
    id: 2,
    name: "Temple City Grand",
    location: "bhubaneswar",
    price: 8000,
    guests: 3,
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c"
  },
  {
    id: 3,
    name: "Urban Oasis Suites",
    location: "bhubaneswar",
    price: 6500,
    guests: 2,
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b"
  },
  {
    id: 4,
    name: "Emerald Palace",
    location: "bhubaneswar",
    price: 12000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
  },
  {
    id: 5,
    name: "City Comfort Residency",
    location: "bhubaneswar",
    price: 4000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1578683010236-d716f9a3f461"
  },

  // ================= PURI =================
  {
    id: 6,
    name: "Sea Pearl Puri",
    location: "puri",
    price: 8500,
    guests: 4,
    image: "https://images.unsplash.com/photo-1590490360182-c33d57733427"
  },
  {
    id: 7,
    name: "Golden Sands Resort",
    location: "puri",
    price: 9500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85"
  },
  {
    id: 8,
    name: "Ocean Breeze Stay",
    location: "puri",
    price: 5000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1501117716987-c8e1ecb210c0"
  },
  {
    id: 9,
    name: "Jagannath Royal Palace",
    location: "puri",
    price: 14000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
  },
  {
    id: 10,
    name: "Beachfront Paradise",
    location: "puri",
    price: 11000,
    guests: 3,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
  },

  // ================= CUTTACK =================
  {
    id: 11,
    name: "Cuttack Royal Stay",
    location: "cuttack",
    price: 4000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1551776235-dde6d482980b"
  },
  {
    id: 12,
    name: "Silver City Suites",
    location: "cuttack",
    price: 6500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1566665797739-1674de7a421a"
  },
  {
    id: 13,
    name: "Heritage Residency",
    location: "cuttack",
    price: 5500,
    guests: 2,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843"
  },
  {
    id: 14,
    name: "Mahanadi Grand",
    location: "cuttack",
    price: 9000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d"
  },
  {
    id: 15,
    name: "Comfort Palace",
    location: "cuttack",
    price: 4800,
    guests: 2,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
  },

  // ================= ROURKELA =================
  {
    id: 16,
    name: "Rourkela Grand Residency",
    location: "rourkela",
    price: 6500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1549294413-26f195200c16"
  },
  {
    id: 17,
    name: "Steel City Inn",
    location: "rourkela",
    price: 4200,
    guests: 2,
    image: "https://images.unsplash.com/photo-1605346434674-a440ca4dc4c0"
  },
  {
    id: 18,
    name: "Harmony Suites",
    location: "rourkela",
    price: 7800,
    guests: 3,
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013"
  },
  {
    id: 19,
    name: "Luxury Haven",
    location: "rourkela",
    price: 11000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7"
  },
  {
    id: 20,
    name: "Elite Residency",
    location: "rourkela",
    price: 5000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae"
  },

  // ================= KONARK =================
  {
    id: 21,
    name: "Sun Temple Resort",
    location: "konark",
    price: 9500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511"
  },
  {
    id: 22,
    name: "Konark Royal Retreat",
    location: "konark",
    price: 7000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32"
  },
  {
    id: 23,
    name: "Golden Heritage Stay",
    location: "konark",
    price: 8500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2"
  },
  {
    id: 24,
    name: "Temple View Palace",
    location: "konark",
    price: 12000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1551776235-dde6d482980b"
  },
  {
    id: 25,
    name: "Sandstone Residency",
    location: "konark",
    price: 6000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae"
  },

  // ================= CHILIKA =================
  {
    id: 26,
    name: "Chilika Lake View Resort",
    location: "chilika",
    price: 7000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945"
  },
  {
    id: 27,
    name: "Lagoon Paradise",
    location: "chilika",
    price: 8500,
    guests: 3,
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267"
  },
  {
    id: 28,
    name: "Blue Waters Retreat",
    location: "chilika",
    price: 9000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1591088398332-8a7791972843"
  },
  {
    id: 29,
    name: "Nature Bliss Stay",
    location: "chilika",
    price: 5000,
    guests: 2,
    image: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7"
  },
  {
    id: 30,
    name: "Luxury Lakefront Palace",
    location: "chilika",
    price: 13000,
    guests: 4,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb"
  }

];


  const handleSearch = () => {

    const filtered = hotels.filter((hotel) => {
      const matchLocation = location ? hotel.location === location : true;
      const matchGuests = guests ? hotel.guests >= guests : true;

      let matchPrice = true;
      if (priceRange === "0-5000") {
        matchPrice = hotel.price <= 5000;
      } else if (priceRange === "5000-10000") {
        matchPrice = hotel.price > 5000 && hotel.price <= 10000;
      } else if (priceRange === "10000+") {
        matchPrice = hotel.price > 10000;
      }

      return matchLocation && matchGuests && matchPrice;
    });

    setResults(filtered.slice(0, 10));
  };

  return (
    <section id="booking" className="bg-[#0f1a18] min-h-screen pt-32 pb-20 px-6 text-white">

      <div className="max-w-6xl mx-auto">

        {bookedHotel && (
          <div className="bg-green-600 text-white text-center py-3 mb-10 rounded">
            🎉 Booking Confirmed at {bookedHotel}
          </div>
        )}

        <p className="text-center text-sm tracking-widest text-[#c6a96d] mb-4 uppercase">
          Discover Luxury in Odisha
        </p>

        <h2 className="text-center text-4xl font-light mb-12 tracking-wide">
          Find Your Perfect Stay
        </h2>

        <div className="grid md:grid-cols-4 gap-6 mb-16">

          <select
            onChange={(e) => setLocation(e.target.value)}
            className="bg-[#0f1a18] text-white border border-gray-600 px-4 py-3 text-sm"
          >
            <option value="">Select Destination</option>
            <option value="bhubaneswar">Bhubaneswar</option>
            <option value="puri">Puri</option>
            <option value="cuttack">Cuttack</option>
            <option value="rourkela">Rourkela</option>
            <option value="konark">Konark</option>
            <option value="chilika">Chilika</option>
          </select>

          <select
            onChange={(e) => setPriceRange(e.target.value)}
            className="bg-[#0f1a18] text-white border border-gray-600 px-4 py-3 text-sm"
          >
            <option value="">Select Price Range</option>
            <option value="0-5000">₹0 - ₹5000</option>
            <option value="5000-10000">₹5000 - ₹10000</option>
            <option value="10000+">₹10000+</option>
          </select>

          <select
            onChange={(e) => setGuests(e.target.value)}
            className="bg-[#0f1a18] text-white border border-gray-600 px-4 py-3 text-sm"
          >
            <option value="">No. of Guests</option>
            <option value="1">1 Guest</option>
            <option value="2">2 Guests</option>
            <option value="3">3 Guests</option>
            <option value="4">4 Guests</option>
          </select>

          <button
            onClick={handleSearch}
            className="bg-[#c6a96d] text-black font-medium tracking-wide py-3 hover:bg-[#a8834d] transition duration-300"
          >
            SEARCH
          </button>
        </div>

        {/* Results */}
        <div className="grid md:grid-cols-2 gap-10">

          {results.map((hotel) => (
            <div
              key={hotel.id}
              className="relative group overflow-hidden rounded-lg border border-gray-700"
            >
              <img
                src={hotel.image}
                alt={hotel.name}
                className="h-[350px] w-full object-cover group-hover:scale-110 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-6">
                <h3 className="text-xl font-light mb-2">
                  {hotel.name}
                </h3>

                <p className="text-sm text-gray-300 mb-4">
                  ₹{hotel.price} / night
                </p>

                <button
                  onClick={() => setBookedHotel(hotel.name)}
                  className="bg-[#c6a96d] text-black font-medium px-6 py-2 hover:bg-[#a8834d] transition duration-300 w-fit"
                >
                  BOOK NOW
                </button>
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
