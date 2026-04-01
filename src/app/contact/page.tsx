"use client";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col items-center justify-start p-4 sm:p-8">
      <section className="w-full max-w-3xl mt-8 bg-white/80 rounded-xl shadow p-0 flex flex-col items-center">
        <div className="w-full bg-blue-900 text-white rounded-t-xl py-6 px-8 text-center">
          <h1 className="text-3xl sm:text-4xl font-bold mb-2">Contact Us</h1>
          <p className="text-base">Have a question or want to book a service? Reach out to us directly or send an inquiry via WhatsApp.</p>
        </div>
        <div className="w-full flex flex-col sm:flex-row gap-8 p-8">
          <div className="flex-1 flex flex-col gap-2 text-gray-700">
            <span className="font-semibold text-lg text-blue-800">Bhuvan Shah</span>
            <span>9, HareKrishna Flat, Nr. AEC Society Office, Sabarmati, Ahmedabad</span>
            <span>Primary: <a href="tel:9586861836" className="text-green-700 font-semibold hover:underline">9586861836</a></span>
            <span>Secondary: <a href="tel:8490064006" className="text-green-700 font-semibold hover:underline">8490064006</a></span>
            <a
              href="https://wa.me/9586861836?text=I%20want%20to%20book%20a%20pest%20control%20service"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-green-700 transition text-base font-semibold mt-3 w-max"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Service via WhatsApp
            </a>
          </div>
          <div className="hidden sm:block w-px bg-gray-200 mx-2" />
          <form
            className="flex-1 flex flex-col gap-3"
            autoComplete="off"
            onSubmit={(e) => {
              e.preventDefault();
              const form = e.currentTarget;
              const name = (form.elements.namedItem('name') as HTMLInputElement)?.value;
              const phone = (form.elements.namedItem('phone') as HTMLInputElement)?.value;
              const message = (form.elements.namedItem('message') as HTMLTextAreaElement)?.value;
              const whatsappMessage = encodeURIComponent(
                `New Pest Control Inquiry:%0AName: ${name}%0APhone: ${phone}%0AMessage: ${message}`
              );
              window.open(`https://wa.me/9586861836?text=${whatsappMessage}`, '_blank');
            }}
          >
            <input type="text" name="name" placeholder="Your Name" required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" />
            <input type="tel" name="phone" placeholder="Your Phone Number" required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" />
            <textarea name="message" placeholder="Your Message" rows={3} required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200" />
            <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded font-semibold hover:bg-blue-800 transition">Send Inquiry via WhatsApp</button>
            <span className="text-xs text-gray-500 mt-1">Your inquiry will be sent directly to WhatsApp.</span>
          </form>
        </div>
      </section>
    </div>
  );
} 