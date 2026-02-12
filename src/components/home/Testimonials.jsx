export default function Testimonials() {
  const reviews = [
    {
      name: "Rahul Sharma",
      text: "Amazing stay and exceptional hospitality. The service was flawless from check-in to departure.",
    },
    {
      name: "Priya Verma",
      text: "Loved the rooms and the serene ambience. Truly a relaxing luxury experience.",
    },
    {
      name: "Arjun Patel",
      text: "The attention to detail in every corner of the property is outstanding. Highly recommended.",
    },
    {
      name: "Sneha Kapoor",
      text: "A perfect getaway. Elegant interiors, delicious dining, and top-class comfort.",
    },
    {
      name: "Vikram Reddy",
      text: "One of the best luxury stays I’ve experienced in India. Premium in every sense.",
    },
    {
      name: "Meera Nair",
      text: "The suites are breathtaking and the hospitality feels truly personalized.",
    },
  ];

  return (
    <section className="bg-[#f3ece4] py-24 px-6">
      
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-semibold text-[#4b2e2b] mb-4">
          What Our Guests Say
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto">
          Genuine experiences shared by our valued guests.
        </p>
      </div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10">

        {reviews.map((review, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition duration-500"
          >
            <p className="italic text-gray-600 mb-6 leading-relaxed">
              “{review.text}”
            </p>

            <div className="border-t border-[#e0d6c8] pt-4">
              <h4 className="text-[#4b2e2b] font-semibold">
                {review.name}
              </h4>
              <p className="text-sm text-[#c6a96d]">
                Verified Guest
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}
