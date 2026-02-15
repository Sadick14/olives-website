'use client';

import { useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const galleryImages = [
    {
      title: "Elegant Buffet Setup",
      category: "Events",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561424?w=500&h=400&fit=crop",
    },
    {
      title: "Traditional Jollof Rice",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450881b1?w=500&h=400&fit=crop",
    },
    {
      title: "Premium Plating",
      category: "Presentation",
      image: "https://images.unsplash.com/photo-1504674900926-04eebc3e852d?w=500&h=400&fit=crop",
    },
    {
      title: "Wedding Catering",
      category: "Events",
      image: "https://images.unsplash.com/photo-1555939594-58d7cb561424?w=500&h=400&fit=crop",
    },
    {
      title: "Corporate Event",
      category: "Events",
      image: "https://images.unsplash.com/photo-1606693281574-3e1b5ee49a0d?w=500&h=400&fit=crop",
    },
    {
      title: "Local Specialties",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=400&fit=crop",
    },
    {
      title: "Grilled Fish",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1556867200-17c6fafce9e0?w=500&h=400&fit=crop",
    },
    {
      title: "Seafood Platter",
      category: "Menu",
      image: "https://images.unsplash.com/photo-1508781500936-60a10dd5441b?w=500&h=400&fit=crop",
    },
  ];

  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-12 text-center tracking-wide">Gallery</h3>
        <p className="text-lg text-gray-700 text-center mb-12">
          A showcase of our beautifully prepared dishes and event setups
        </p>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {galleryImages.map((image, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedImage(idx)}
              className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition cursor-pointer"
            >
              {/* Image */}
              <img
                src={image.image}
                alt={image.title}
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-300"
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white p-4 duration-300">
                <h4 className="text-xl font-bold mb-2 text-center">{image.title}</h4>
                <p className="text-sm text-amber-100">{image.category}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage !== null && (
          <div 
            className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <div className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden" onClick={(e) => e.stopPropagation()}>
              {/* Close button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center z-10"
              >
                <AiOutlineClose className="text-xl" />
              </button>

              {/* Image */}
              <img
                src={galleryImages[selectedImage].image}
                alt={galleryImages[selectedImage].title}
                className="w-full h-96 object-cover"
              />

              {/* Info */}
              <div className="p-6 bg-gray-50">
                <h4 className="text-2xl font-bold text-emerald-900 mb-2">{galleryImages[selectedImage].title}</h4>
                <p className="text-gray-600 mb-4">{galleryImages[selectedImage].category}</p>
                
                {/* Navigation */}
                <div className="flex gap-4">
                  <button
                    onClick={() => setSelectedImage((selectedImage - 1 + galleryImages.length) % galleryImages.length)}
                    className="flex-1 bg-emerald-700 text-white py-2 rounded-lg hover:bg-emerald-800 transition font-semibold flex items-center justify-center gap-2"
                  >
                    <FiChevronLeft className="text-lg" />
                    Previous
                  </button>
                  <button
                    onClick={() => setSelectedImage((selectedImage + 1) % galleryImages.length)}
                    className="flex-1 bg-emerald-700 text-white py-2 rounded-lg hover:bg-emerald-800 transition font-semibold flex items-center justify-center gap-2"
                  >
                    Next
                    <FiChevronRight className="text-lg" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
