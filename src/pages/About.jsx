import aboutImg from "../assets/villas.jpg"; // use any luxury image

export default function About() {
  return (
    <div className="bg-[#f3ece4] text-[#4b2e2b]">

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6 text-center">
        <h1 className="text-5xl md:text-6xl font-light tracking-wide mb-6">
          About LuxuryStay
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-relaxed">
          Where timeless elegance meets modern comfort. We craft unforgettable
          experiences through refined hospitality and serene spaces.
        </p>
      </section>

      {/* Image + Content Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="overflow-hidden rounded-2xl shadow-xl">
          <img
            src={aboutImg}
            alt="Luxury Villas"
            className="w-full h-[500px] object-cover hover:scale-105 transition duration-700"
          />
        </div>

        {/* Content */}
        <div>
          <h2 className="text-4xl font-semibold mb-6">
            Experience Unmatched Luxury
          </h2>

          <p className="text-gray-600 mb-6 leading-relaxed">
            At LuxuryStay, we believe hospitality is an art. Every suite is
            thoughtfully designed to provide comfort, sophistication, and
            tranquility. From curated interiors to world-class service, every
            detail reflects our commitment to excellence.
          </p>

          <p className="text-gray-600 leading-relaxed">
            Whether you're traveling for business or leisure, we ensure your
            stay becomes a memory worth revisiting.
          </p>
        </div>

      </section>

      {/* Stats Section */}
      <section className="bg-[#4b2e2b] text-white py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-4 gap-10 text-center">

          <div>
            <h3 className="text-5xl font-light text-[#c6a96d]">10+</h3>
            <p className="mt-3 text-sm tracking-wide">
              Years of Excellence
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-light text-[#c6a96d]">500+</h3>
            <p className="mt-3 text-sm tracking-wide">
              Luxury Suites
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-light text-[#c6a96d]">50k+</h3>
            <p className="mt-3 text-sm tracking-wide">
              Happy Guests
            </p>
          </div>

          <div>
            <h3 className="text-5xl font-light text-[#c6a96d]">5★</h3>
            <p className="mt-3 text-sm tracking-wide">
              Premium Rating
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
