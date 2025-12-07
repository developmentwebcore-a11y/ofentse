import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActionButton() {
  return (
    <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
      <a
        href="https://wa.me/27861027271"
        target="_blank"
        rel="noopener noreferrer"
        className="bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        aria-label="WhatsApp"
      >
        <MessageCircle size={24} />
      </a>
      <a
        href="tel:0861027271"
        className="bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110"
        aria-label="Call Now"
      >
        <Phone size={24} />
      </a>
    </div>
  );
}
