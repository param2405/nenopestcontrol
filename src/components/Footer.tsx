import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-blue-900 text-white py-6 flex flex-col items-center mt-16">
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between w-full max-w-4xl px-4">
        <div className="text-center sm:text-left">&copy; {new Date().getFullYear()} Neno Pest Control. All rights reserved.</div>
        <div className="flex gap-6 text-sm">
          <Link href="/" className="hover:underline">Home</Link>
          <Link href="/services" className="hover:underline">Services</Link>
          <Link href="/contact" className="hover:underline">Contact</Link>
        </div>
      </div>
      <div className="text-xs text-green-200 mt-2 flex items-center gap-1 group relative">
        <span className="text-pink-400">&#10084;</span>
        <span className="font-semibold underline cursor-default">Made by P &amp; D Technology</span>
        <span className="absolute left-1/2 -translate-x-1/2 -top-7 bg-blue-900 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-10">
          Website designed &amp; developed by P &amp; D Technology
        </span>
      </div>
    </footer>
  );
} 