export default function Contact() {
  return (
    <div  id="contact" className="py-20 max-w-xl mx-auto px-6">
      <h2 className="text-4xl font-bold text-center mb-8">
        Contact Us
      </h2>

      <form className="space-y-4">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full p-3 border rounded-lg"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded-lg"
        />
        <textarea
          rows="4"
          placeholder="Message"
          className="w-full p-3 border rounded-lg"
        ></textarea>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}
