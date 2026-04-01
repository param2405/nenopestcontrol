"use client";

export default function ContactForm() {
  return (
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
      <input type="text" name="name" placeholder="Your Name" required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-800" />
      <input type="tel" name="phone" placeholder="Your Phone Number" required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-800" />
      <textarea name="message" placeholder="Your Message" rows={3} required className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-800" />
      <button type="submit" className="bg-blue-700 text-white px-4 py-2 rounded font-semibold hover:bg-blue-800 transition">Send Inquiry via WhatsApp</button>
      <span className="text-sm text-gray-700 mt-1">Your inquiry will be sent directly to WhatsApp.</span>
    </form>
  );
} 