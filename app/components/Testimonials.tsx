'use client';

import { testimonials } from '@/lib/menuData';
import { AiFillStar } from 'react-icons/ai';
import { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000); // Change testimonial every 5 seconds
    return () => clearInterval(interval);
  }, []);

  const renderStars = () => (
    <div className="flex gap-1 text-amber-300">
      {[...Array(5)].map((_, i) => (
        <AiFillStar key={i} className="text-lg" />
      ))}
    </div>
  );

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  return (
    <section className="py-20 px-6 bg-amber-50">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-12 text-center tracking-wide">Testimonials</h3>
        <p className="text-lg text-gray-700 text-center mb-12">What our clients say about our food and service</p>
        
        <div className="relative">
          {/* Carousel container */}
          <div className="bg-white rounded-lg shadow-lg p-8 md:p-12 min-h-64 flex flex-col justify-center">
            <div className="mb-6">
              {renderStars()}
            </div>
            
            <p className="text-gray-700 italic text-xl mb-8 leading-relaxed">
              "{testimonials[currentIndex].text}"
            </p>

            <div>
              <p className="font-bold text-emerald-900 text-lg">{testimonials[currentIndex].name}</p>
              <p className="text-gray-600">{testimonials[currentIndex].event}</p>
            </div>
          </div>

          {/* Navigation buttons */}
          <div className="flex gap-4 mt-8 justify-center">
            <button
              onClick={goToPrevious}
              className="bg-emerald-700 text-white p-3 rounded-full hover:bg-emerald-800 transition shadow-md"
            >
              <FiChevronLeft className="text-xl" />
            </button>
            <button
              onClick={goToNext}
              className="bg-emerald-700 text-white p-3 rounded-full hover:bg-emerald-800 transition shadow-md"
            >
              <FiChevronRight className="text-xl" />
            </button>
          </div>

          {/* Indicator dots */}
          <div className="flex gap-2 justify-center mt-6">
            {testimonials.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`w-2 h-2 rounded-full transition ${
                  idx === currentIndex ? 'bg-emerald-700 w-6' : 'bg-amber-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
