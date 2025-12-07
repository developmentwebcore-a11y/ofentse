import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">
              All Round Cleaning Services
            </h3>
            <p className="mb-4">
              Professional cleaning company based in Boksburg, serving Gauteng.
              High-quality residential and commercial cleaning with cheerful,
              hardworking staff and hands-on management.
            </p>
            <div className="flex items-center gap-2 mb-2">
              <Phone size={16} />
              <a href="tel:0861027271" className="hover:text-blue-400 transition-colors">
                086 102 7271
              </a>
            </div>
            <div className="flex items-start gap-2">
              <MapPin size={16} className="mt-1 flex-shrink-0" />
              <span>15 Transvaal St, Ravensklip, Boksburg, 1459</span>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-blue-400 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-blue-400 transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link to="/testimonials" className="hover:text-blue-400 transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-blue-400 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Operating Hours</h4>
            <div className="flex items-start gap-2 mb-3">
              <Clock size={16} className="mt-1 flex-shrink-0" />
              <div className="text-sm">
                <p>Mon – Fri: 8am – 5pm</p>
                <p>Sat: 8am – 1pm</p>
                <p>Sun: Closed</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p>© {new Date().getFullYear()} All Round Cleaning Services. All rights reserved.</p>
          <p className="mt-2">Built with 💙 using Bolt.new</p>
        </div>
      </div>
    </footer>
  );
}
