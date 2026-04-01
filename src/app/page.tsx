import { ShieldCheckIcon, SparklesIcon, BoltIcon, UserGroupIcon, ClockIcon, GlobeAltIcon } from '@heroicons/react/24/solid';
import ContactForm from './components/ContactForm';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-start p-4 sm:p-8">
      {/* Hero Section */}
      <section className="w-full max-w-3xl text-center py-12 flex flex-col items-center" aria-labelledby="hero-heading">
        <div className="flex flex-col items-center gap-2 mb-4">
          <h1 id="hero-heading" className="text-4xl sm:text-5xl font-extrabold text-blue-900 mb-2">NENO Pest Control Services</h1>
          <p className="text-lg sm:text-xl text-gray-700 font-medium mb-2">Protecting Your Home, Naturally.</p>
          <p className="text-base text-gray-600 mb-4">Family Safe.</p>
        </div>
        <a
          href="https://wa.me/9586861836?text=I%20want%20to%20book%20a%20pest%20control%20service"
          className="inline-block bg-green-600 text-white px-8 py-3 rounded-lg shadow-lg hover:bg-green-700 transition text-lg font-semibold mb-6"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Book a pest control service via WhatsApp"
        >
          Book via WhatsApp
        </a>
        {/* Trust Badges */}
        <div className="flex flex-wrap justify-center gap-6 mt-4" role="list" aria-label="Trust badges">
          <div className="flex flex-col items-center" role="listitem">
            <ShieldCheckIcon className="w-12 h-12 text-green-700" aria-hidden="true" />
            <span className="text-xs mt-1 text-gray-700">Branded Chemicals Only</span>
          </div>
          <div className="flex flex-col items-center" role="listitem">
            <SparklesIcon className="w-12 h-12 text-yellow-500" aria-hidden="true" />
            <span className="text-xs mt-1 text-gray-700">100% Satisfaction</span>
          </div>
        </div>
      </section>
      {/* Services Section */}
      <section className="w-full max-w-4xl mt-8 text-center" aria-labelledby="services-heading">
        <h2 id="services-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-6">Our Services</h2>
        <p className="mb-4 text-gray-700">Explore our full range of pest control and netting solutions for homes and businesses.</p>
        <a 
          href="/services" 
          className="inline-block bg-blue-700 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-800 transition text-lg font-semibold"
          aria-label="View all our pest control services"
        >
          View All Services
        </a>
      </section>
      {/* About Us Section */}
      <section className="w-full max-w-3xl mt-16 bg-white rounded-xl shadow p-8 flex flex-col items-center" aria-labelledby="about-heading">
        <h2 id="about-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">About Us</h2>
        <p className="text-gray-700 text-center mb-2">Neno Pest Control is a pest control company based in Ahmedabad, India, with over 15 years of experience. We are committed to providing safe, effective, and eco-friendly pest management solutions for homes and businesses.</p>
        <p className="text-gray-700 text-center mb-2">Our trained and professional staff use only high-quality, branded chemicals to ensure the safety of your family and property. We pride ourselves on fast, affordable service and long-lasting protection from pests.</p>
        <p className="text-green-700 font-semibold mt-2">15+ Years of Trusted Service</p>
      </section>
      {/* Why Choose Us Section */}
      <section className="w-full max-w-3xl mt-12 bg-blue-50 rounded-xl shadow p-8 flex flex-col items-center" aria-labelledby="why-choose-heading">
        <h2 id="why-choose-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">Why Choose Us?</h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full" role="list">
          <li className="flex items-center gap-3" role="listitem">
            <BoltIcon className="w-7 h-7 text-yellow-500" aria-hidden="true" />
            <span className="text-gray-700">Fast & Affordable</span>
          </li>
          <li className="flex items-center gap-3" role="listitem">
            <UserGroupIcon className="w-7 h-7 text-gray-700" aria-hidden="true" />
            <span className="text-gray-700">Trained & Professional Staff</span>
          </li>
          <li className="flex items-center gap-3" role="listitem">
            <GlobeAltIcon className="w-7 h-7 text-green-500" aria-hidden="true" />
            <span className="text-gray-700">Eco-friendly & Safe Methods</span>
          </li>
          <li className="flex items-center gap-3" role="listitem">
            <ClockIcon className="w-7 h-7 text-purple-700" aria-hidden="true" />
            <span className="text-gray-700">Long-lasting Protection</span>
          </li>
          <li className="flex items-center gap-3" role="listitem">
            <SparklesIcon className="w-7 h-7 text-yellow-500" aria-hidden="true" />
            <span className="text-gray-700">100% Satisfaction Guarantee</span>
          </li>
        </ul>
      </section>
      {/* Testimonials Section */}
      <section className="w-full max-w-3xl mt-16 bg-white rounded-xl shadow p-8 flex flex-col items-center" aria-labelledby="testimonials-heading">
        <h2 id="testimonials-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">Testimonials</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full" role="list">
          <div className="bg-blue-50 rounded-lg p-4 shadow flex flex-col items-start" role="listitem">
            <blockquote className="text-gray-700 italic mb-2">Neno Pest Control provided fast and effective service. We haven&apos;t seen a single pest since!</blockquote>
            <cite className="text-sm font-semibold text-blue-800 not-italic">– Priya S., Homeowner</cite>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 shadow flex flex-col items-start" role="listitem">
            <blockquote className="text-gray-700 italic mb-2">Very professional staff and eco-friendly chemicals. Highly recommended for offices!</blockquote>
            <cite className="text-sm font-semibold text-blue-800 not-italic">– Rajesh P., Office Manager</cite>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 shadow flex flex-col items-start" role="listitem">
            <blockquote className="text-gray-700 italic mb-2">Affordable and reliable. The team explained everything and did a thorough job.</blockquote>
            <cite className="text-sm font-semibold text-blue-800 not-italic">– Meena T., Shop Owner</cite>
          </div>
          <div className="bg-blue-50 rounded-lg p-4 shadow flex flex-col items-start" role="listitem">
            <blockquote className="text-gray-700 italic mb-2">We use Neno for all our properties. 100% satisfied every time.</blockquote>
            <cite className="text-sm font-semibold text-blue-800 not-italic">– Amit S., Property Manager</cite>
          </div>
        </div>
      </section>
      {/* FAQs Section */}
      <section className="w-full max-w-3xl mt-12 bg-blue-50 rounded-xl shadow p-8 flex flex-col items-center" aria-labelledby="faq-heading">
        <h2 id="faq-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">Frequently Asked Questions</h2>
        <div className="w-full flex flex-col gap-4">
          <details className="bg-white rounded-lg p-4 shadow">
            <summary className="font-semibold text-blue-800 cursor-pointer">Is pest control safe for children and pets?</summary>
            <p className="text-gray-700 mt-2">Yes! We use only government-approved, branded chemicals that are safe for families and pets when applied by our trained professionals.</p>
          </details>
          <details className="bg-white rounded-lg p-4 shadow">
            <summary className="font-semibold text-blue-800 cursor-pointer">How long does the treatment last?</summary>
            <p className="text-gray-700 mt-2">Most treatments provide protection for 3–6 months, depending on the type of pest and environment. We offer long-lasting solutions and guidance for prevention.</p>
          </details>
          <details className="bg-white rounded-lg p-4 shadow">
            <summary className="font-semibold text-blue-800 cursor-pointer">Do I need to leave my home during treatment?</summary>
            <p className="text-gray-700 mt-2">For most general pest control services, you do not need to leave. For certain treatments (like bed bugs or heavy fumigation), we may advise a short absence for safety.</p>
          </details>
          <details className="bg-white rounded-lg p-4 shadow">
            <summary className="font-semibold text-blue-800 cursor-pointer">How do I book a service?</summary>
            <p className="text-gray-700 mt-2">Simply click the WhatsApp button on our website or fill out the inquiry form. We&apos;ll respond quickly to confirm your booking.</p>
          </details>
        </div>
      </section>
      {/* Contact/Inquiry Section */}
      <section className="w-full max-w-3xl mt-16 bg-white rounded-xl shadow p-8 flex flex-col items-center" id="contact" aria-labelledby="contact-heading">
        <h2 id="contact-heading" className="text-2xl sm:text-3xl font-bold text-blue-900 mb-4 text-center">Contact Us</h2>
        <div className="w-full flex flex-col sm:flex-row gap-8 mb-8">
          <div className="flex-1 flex flex-col gap-2 text-gray-700">
            <span className="font-semibold text-lg text-blue-800">Bhuvan Shah</span>
            <address className="not-italic">
              9, HareKrishna Flat, Nr. AEC Society Office, Sabarmati, Ahmedabad
            </address>
            <span>Primary: <a href="tel:9586861836" className="text-green-700 font-semibold hover:underline">9586861836</a></span>
            <span>Secondary: <a href="tel:8490064006" className="text-green-700 font-semibold hover:underline">8490064006</a></span>
            <a
              href="https://wa.me/9586861836?text=I%20want%20to%20book%20a%20pest%20control%20service"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-green-700 transition text-base font-semibold mt-3 w-max"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Book a pest control service via WhatsApp"
            >
              Book a Service via WhatsApp
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
