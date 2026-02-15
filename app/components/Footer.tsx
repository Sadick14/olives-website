'use client';

import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

export default function Footer() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold mb-4">Olives</h3>
            <p className="text-gray-400 text-sm">
              Luxury Event Catering
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm uppercase tracking-wide">Navigation</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition">About</button></li>
              <li><button onClick={() => scrollToSection('services')} className="hover:text-white transition">Services</button></li>
              <li><button onClick={() => scrollToSection('menu')} className="hover:text-white transition">Menu</button></li>
              <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition">Contact</button></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm uppercase tracking-wide">Contact</h4>
            <ul className="space-y-2 text-gray-400 text-sm">
              <li><a href="tel:+233123456789" className="hover:text-white transition">+233 (0) 123 456 789</a></li>
              <li><a href="mailto:info@olivescatering.com" className="hover:text-white transition">info@olivescatering.com</a></li>
              <li className="text-gray-500">Accra, Ghana</li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold mb-4 text-white text-sm uppercase tracking-wide">Follow</h4>
            <div className="flex gap-3">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-emerald-700 rounded text-sm flex items-center justify-center transition" title="Facebook">
                <FiFacebook className="text-base" />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-emerald-700 rounded text-sm flex items-center justify-center transition" title="Instagram">
                <FiInstagram className="text-base" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-emerald-700 rounded text-sm flex items-center justify-center transition" title="Twitter">
                <FiTwitter className="text-base" />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-9 h-9 bg-gray-800 hover:bg-emerald-700 rounded text-sm flex items-center justify-center transition" title="LinkedIn">
                <FiLinkedin className="text-base" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Border and Copyright */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-xs gap-4">
            <p>&copy; {currentYear} Olives Luxury Event Catering. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition">Privacy</a>
              <a href="#" className="hover:text-white transition">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
