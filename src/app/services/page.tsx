"use client";
import Image from "next/image";
import { BoltIcon, UserGroupIcon, BugAntIcon, ShieldExclamationIcon, ExclamationTriangleIcon, FireIcon } from '@heroicons/react/24/solid';

export default function Services() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-start p-4 sm:p-8">
      <section className="w-full max-w-4xl mt-8">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-900 mb-2 text-center">Our Services</h1>
        <p className="text-center text-gray-700 mb-8">We offer a complete range of pest control and netting solutions for homes, offices, and businesses. Click on any service to learn more or contact us for a custom solution.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 bg-white/60 rounded-xl p-4">
          {/* Service: General Pest Control */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <BugAntIcon className="w-14 h-14 text-green-700" />
            <h3 className="font-semibold text-lg mt-3 mb-1">General Pest Control</h3>
            <p className="text-sm text-gray-600 text-center">Comprehensive protection for homes & businesses against common pests. Includes inspection, targeted treatment, and follow-up for lasting results.</p>
          </div>
          {/* Service: Termite Treatment */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <ShieldExclamationIcon className="w-14 h-14 text-yellow-700" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Termite Treatment</h3>
            <p className="text-sm text-gray-600 text-center">Advanced solutions to eliminate termites and protect your property. Pre- and post-construction treatments available.</p>
          </div>
          {/* Service: Bed Bug Treatment */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <ExclamationTriangleIcon className="w-14 h-14 text-red-500" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Bed Bug Treatment</h3>
            <p className="text-sm text-gray-600 text-center">Effective removal of bed bugs for a safe and comfortable sleep. Includes inspection, chemical, and non-chemical options.</p>
          </div>
          {/* Service: Cockroach Removal */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <FireIcon className="w-14 h-14 text-orange-600" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Cockroach Removal</h3>
            <p className="text-sm text-gray-600 text-center">Targeted treatments to keep your space cockroach-free. Safe for kitchens, homes, and businesses.</p>
          </div>
          {/* Service: Mosquito Control */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/Mosquito-Net.jpg" alt="Mosquito Net" width={80} height={80} className="rounded-lg border-2 border-green-400 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Mosquito Net</h3>
            <p className="text-sm text-gray-600 text-center">Effective mosquito nets for windows and doors to keep your home bite-free. Multiple styles and colors available.</p>
          </div>
          {/* Service: Rodent Control */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <UserGroupIcon className="w-14 h-14 text-gray-700" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Rodent Control</h3>
            <p className="text-sm text-gray-600 text-center">Safe and effective solutions to keep rodents away. Includes traps, baits, and proofing advice.</p>
          </div>
          {/* Service: Disinfection & Sanitization */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <BoltIcon className="w-14 h-14 text-purple-700" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Disinfection & Sanitization</h3>
            <p className="text-sm text-gray-600 text-center">Professional sanitization for a healthier, safer environment. Suitable for homes, offices, and commercial spaces.</p>
          </div>
          {/* Service: Bird Net */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/bird-net.jpg" alt="Bird Net" width={80} height={80} className="rounded-lg border-2 border-blue-400 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Bird Net</h3>
            <p className="text-sm text-gray-600 text-center">Protect your premises from birds with durable, safe netting solutions. Custom installation for balconies, windows, and open areas.</p>
          </div>
          {/* Service: Invisible Net */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/Invisible-Net.jpg" alt="Invisible Net" width={80} height={80} className="rounded-lg border-2 border-gray-400 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Invisible Net</h3>
            <p className="text-sm text-gray-600 text-center">Discreet netting for windows and balconies, keeping pests out without blocking your view. High-quality, long-lasting material.</p>
          </div>
          {/* Service: Slider Mosquito Net */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/slider-mosquito-net.jpg" alt="Slider Mosquito Net" width={80} height={80} className="rounded-lg border-2 border-pink-400 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Slider Mosquito Net</h3>
            <p className="text-sm text-gray-600 text-center">Convenient sliding mosquito nets for easy access and protection. Ideal for large windows and doors.</p>
          </div>
          {/* Service: Green Curtains */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/green-curtains.jpg" alt="Green Curtains" width={80} height={80} className="rounded-lg border-2 border-green-700 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Green Curtains</h3>
            <p className="text-sm text-gray-600 text-center">Eco-friendly green curtains for privacy and natural cooling. Custom sizes and installation.</p>
          </div>
          {/* Service: Swing Hook */}
          <div className="bg-white rounded-xl shadow p-5 flex flex-col items-center hover:scale-105 hover:shadow-lg transition-transform cursor-pointer">
            <Image src="/services/swing-hooks.jpg" alt="Swing Hook" width={80} height={80} className="rounded-lg border-2 border-gray-700 shadow-sm object-cover" />
            <h3 className="font-semibold text-lg mt-3 mb-1">Swing Hook</h3>
            <p className="text-sm text-gray-600 text-center">Strong and reliable swing hooks for home and garden use. Professional fitting available.</p>
          </div>
        </div>
      </section>
    </div>
  );
} 