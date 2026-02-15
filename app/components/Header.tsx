'use client';

import { useState } from 'react';
import { GiOlive } from 'react-icons/gi';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  const handleBookNow = () => {
    scrollToSection('contact');
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
          <GiOlive className="text-3xl text-emerald-700" />
          <div>
            <h1 className="text-2xl font-bold text-emerald-900">Olives</h1>
            <p className="text-xs text-yellow-700">Luxury Event Catering</p>
          </div>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-emerald-900 font-medium">
          <button onClick={() => scrollToSection('about')} className="hover:text-emerald-700 transition">About</button>
          <button onClick={() => scrollToSection('services')} className="hover:text-emerald-700 transition">Services</button>
          <button onClick={() => scrollToSection('menu')} className="hover:text-emerald-700 transition">Menu</button>
          <button onClick={() => scrollToSection('contact')} className="hover:text-emerald-700 transition">Contact</button>
        </div>

        {/* Book Now Button */}
        <button 
          onClick={handleBookNow}
          className="hidden md:block bg-emerald-700 text-white px-6 py-2 rounded-lg hover:bg-emerald-800 transition font-medium"
        >
          Book Now
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-emerald-900 text-2xl"
        >
          {mobileMenuOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 py-4 px-6">
          <div className="space-y-3">
            <button 
              onClick={() => scrollToSection('about')}
              className="block w-full text-left py-2 text-emerald-900 hover:text-emerald-600 font-medium"
            >
              About
            </button>
            <button 
              onClick={() => scrollToSection('services')}
              className="block w-full text-left py-2 text-emerald-900 hover:text-emerald-600 font-medium"
            >
              Services
            </button>
            <button 
              onClick={() => scrollToSection('menu')}
              className="block w-full text-left py-2 text-emerald-900 hover:text-emerald-600 font-medium"
            >
              Menu
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left py-2 text-emerald-900 hover:text-emerald-600 font-medium"
            >
              Contact
            </button>
            <button 
              onClick={handleBookNow}
              className="block w-full bg-emerald-700 text-white py-2 rounded-lg hover:bg-emerald-800 font-medium mt-2"
            >
              Book Now
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
