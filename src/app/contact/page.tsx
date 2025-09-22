export default function ContactPage() {
  return (
    <section className="flex justify-center items-center py-20">
      <div className="bg-black/50 backdrop-blur-lg rounded-2xl shadow-xl p-10 w-full max-w-lg border border-sky-400 text-center">
        <h1 className="text-3xl mb-6 text-sky-400 font-bold drop-shadow-[0_0_10px_#38bdf8]">
          Contact Me
        </h1>

        {/* Contact Info */}
        <div className="space-y-4 text-gray-300">
          <p className="bg-gray-900/60 p-3 rounded-lg shadow-md border border-gray-700">
            📞 Phone: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900/60 p-3 rounded-lg shadow-md border border-gray-700">
            💬 WhatsApp: <span className="text-white">03455150512</span>
          </p>
          <p className="bg-gray-900/60 p-3 rounded-lg shadow-md border border-gray-700">
            📧 Email: <span className="text-white">khurram0551512@gmail.com</span>
          </p>
        </div>

        {/* Contact Form */}
        <form className="mt-8 space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:border-sky-400 outline-none"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:border-sky-400 outline-none"
          />
          <textarea
            placeholder="Your Message"
            rows={4}
            className="w-full p-3 rounded-lg bg-gray-900/60 border border-gray-700 focus:border-sky-400 outline-none"
          />
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-sky-500 to-blue-500 py-3 rounded-lg font-bold hover:scale-105"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
