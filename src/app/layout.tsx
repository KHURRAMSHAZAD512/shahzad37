import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "VIP Portfolio",
  description: "Modern Stylish Portfolio Website",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* 🔹 VIP Navbar */}
        <nav className="bg-black/40 backdrop-blur-xl border-b border-fuchsia-500 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <h1 className="text-2xl font-extrabold bg-gradient-to-r from-fuchsia-400 to-cyan-400 text-transparent bg-clip-text drop-shadow-[0_0_10px_#f0f]">
              MyPortfolio
            </h1>
            <div className="space-x-6">
              <Link href="/" className="hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_#f0f]">Home</Link>
              <Link href="/about" className="hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_#f0f]">About</Link>
              <Link href="/contact" className="hover:text-fuchsia-400 hover:drop-shadow-[0_0_10px_#f0f]">Contact</Link>
            </div>
          </div>
        </nav>

        <main className="min-h-screen">{children}</main>

        {/* 🔹 Footer */}
        <footer className="bg-black/40 border-t border-gray-700 text-center py-6 text-gray-400">
          © {new Date().getFullYear()} My Portfolio — Built with Next.js 15 🚀
        </footer>
      </body>
    </html>
  );
}
