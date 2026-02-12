import infinity from "../../assets/infinity.jpg";
import spa from "../../assets/spa.jpg";
import dining from "../../assets/dining.jpg";
import villas from "../../assets/villas.jpg";
import pickup from "../../assets/pickup.jpg";
import roomservice from "../../assets/roomservice.jpg";

export default function Amenities() {
  const amenities = [
    {
      title: "Infinity Pool",
      desc: "Relax in our temperature-controlled luxury infinity pool.",
      img: infinity,
    },
    {
      title: "Luxury Spa",
      desc: "Rejuvenate your senses with our premium spa therapies.",
      img: spa,
    },
    {
      title: "Fine Dining",
      desc: "Experience world-class cuisine curated by top chefs.",
      img: dining,
    },
    {
      title: "Private Villas",
      desc: "Absolute privacy with breathtaking scenic views.",
      img: villas,
    },
    {
      title: "Airport Pickup",
      desc: "Seamless luxury transfers for your convenience.",
      img: pickup,
    },
    {
      title: "24/7 Room Service",
      desc: "Enjoy premium service anytime, day or night.",
      img: roomservice,
    },
  ];

  return (
    <section className="bg-[#f3ece4] py-20 px-6">
      <h2 className="text-4xl font-bold text-center text-[#4b2e2b] mb-14">
        Luxury Amenities
      </h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">
        {amenities.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-500 group"
          >
            <div className="h-56 overflow-hidden relative">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
              />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-500"></div>
            </div>

            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-[#4b2e2b] mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
