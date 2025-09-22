export default function HomePage() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-20">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-sky-400 to-blue-400 text-transparent bg-clip-text drop-shadow-[0_0_15px_#38bdf8]">
        Welcome to My Portfolio 🌟
      </h1>
      <p className="text-gray-300 mt-4 max-w-2xl">
        Hi, I'm Khurram Shahzad — A passionate web developer creating modern and stylish websites with Next.js & TailwindCSS.
      </p>

      {/* Profile Image */}
      <div className="mt-10">
        <img
          src="/khurram.jpg"
          alt="My Profile"
          className="w-30 h-30 rounded-full border-4 border-sky-400 shadow-lg shadow-sky-500/70"
        />
      </div>

      {/* Buttons */}
      <div className="mt-8 flex gap-6">
        <a
          href="/contact"
          className="px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-500 rounded-full shadow-md hover:scale-105"
        >
          Hire Me
        </a>
        <a
          href="/cv.pdf"
          className="px-6 py-3 bg-gradient-to-r from-blue-500 to-sky-500 rounded-full shadow-md hover:scale-105"
        >
          Download CV
        </a>
      </div>
    </section>
  );
}
