import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="w-full bg-green-950 shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/">
            <div className="h-14 w-14 flex items-center justify-center bg-white rounded-full overflow-hidden border-2 border-green-700">
              <Image src="/logo.png" alt="Neno Pest Control Logo" width={56} height={56} className="object-contain" />
            </div>
          </Link>
          <div className="flex flex-col">
            <span className="font-bold text-xl text-white tracking-wide leading-tight">NENO PEST CONTROL</span>
            <span className="text-green-300 text-xs font-semibold tracking-widest">PROTECTING YOUR HOME, NATURALLY.</span>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-6 text-base font-medium items-center">
          <Link href="/" className="text-white hover:text-green-300 transition">Home</Link>
          <Link href="/services" className="text-white hover:text-green-300 transition">Services</Link>
          <Link href="/contact" className="text-white hover:text-green-300 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
} 