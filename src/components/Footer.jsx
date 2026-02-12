export default function Footer() {
  return (
    <footer
      id="contact"
      className="bg-[#0f1a18] text-gray-300 pt-20 pb-10 px-6"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">

        {/* Check In / Out */}
        <div>
          <h3 className="text-white text-xl mb-6 font-light tracking-wide">
            Check In / Out
          </h3>
          <p className="text-sm mb-2">Mon - Thurs : 10:00 AM to 11:30 AM</p>
          <p className="text-sm mb-2">Fri - Sat : 10:30 AM to 11:30 AM</p>
          <p className="text-sm">Sun & Holiday : 9:30 AM to 10:30 AM</p>
        </div>

        {/* Get in Touch */}
        <div>
          <h3 className="text-white text-xl mb-6 font-light tracking-wide">
            Get in Touch
          </h3>
          <p className="text-sm mb-3">
            244, First Floor, 11 St Roots Terrace, Bhubaneswar
          </p>
          <p className="text-sm mb-3">
            +91 98765 43210
          </p>
          <p className="text-sm">
            info@luxurystay.com
          </p>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white text-xl mb-6 font-light tracking-wide">
            Social Media
          </h3>
          <div className="flex gap-6 text-sm">
            <span className="hover:text-[#c6a96d] cursor-pointer transition">
              Facebook
            </span>
            <span className="hover:text-[#c6a96d] cursor-pointer transition">
              Instagram
            </span>
            <span className="hover:text-[#c6a96d] cursor-pointer transition">
              Twitter
            </span>
          </div>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-16 pt-6 text-center text-xs text-gray-500">
        © 2026 LuxuryStay. All rights reserved.
      </div>
    </footer>
  );
}
