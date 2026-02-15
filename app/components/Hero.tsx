'use client';

import { GiOlive } from 'react-icons/gi';

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen w-full relative overflow-hidden flex items-center justify-center"
      style={{
        backgroundImage: 'url(/catering_buffet_at_event.webp)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black/80"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <div className="space-y-8">
          <div className="flex justify-center mb-4">
            <GiOlive className="text-6xl text-amber-300 drop-shadow-lg" />
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold text-amber-300 leading-tight drop-shadow-lg tracking-wide\">
            Luxury Catering for Unforgettable Events
          </h2>
          
          <p className="text-xl md:text-2xl text-white leading-relaxed drop-shadow-md">
            Exceptional Ghanaian cuisine, beautifully prepared and professionally served for weddings, corporate events, parties, and special celebrations.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-8 justify-center">
            <button 
              onClick={scrollToContact}
              className="bg-yellow-700 text-white px-8 py-4 rounded-lg hover:bg-emerald-800 transition font-medium text-lg hover:scale-105 transform duration-200 shadow-lg"
            >
              Request a Quote
            </button>
            <button 
              onClick={scrollToContact}
              className="bg-white text-yellow-700 px-8 py-4 rounded-lg hover:bg-amber-50 transition font-medium text-lg hover:scale-105 transform duration-200 shadow-lg font-bold"
            >
              Book Your Event
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
