'use client';

import { useState } from 'react';
import { menuData } from '@/lib/menuData';

const menuImages = {
  localStarch: [
    "https://images.unsplash.com/photo-1568901346375-23c9450881b1?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1552304226-a6d1a3048f52?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1505252585461-04db1267ae5b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1571407614406-2e3d0c58e1bf?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1585238341710-4b9e5e7bb2b8?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1552304226-a6d1a3048f52?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450881b1?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1505252585461-04db1267ae5b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1571407614406-2e3d0c58e1bf?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1585238341710-4b9e5e7bb2b8?w=400&h=300&fit=crop",
  ],
  localMains: [
    "https://images.unsplash.com/photo-1508781500936-60a10dd5441b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1580959375944-abd7a3a67af3?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1529042410759-befb1204b3ef?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1605521209278-9b9c5b0b0b0b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1508781500936-60a10dd5441b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1529042410759-befb1204b3ef?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1580959375944-abd7a3a67af3?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1508781500936-60a10dd5441b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1605521209278-9b9c5b0b0b0b?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1529042410759-befb1204b3ef?w=400&h=300&fit=crop",
  ],
  continental: [
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1569718776907-3de50b809737?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1568901346375-23c9450881b1?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1552877158-e9c8c9d4cbfc?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1612874742237-6526221fcf4f?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    "https://images.unsplash.com/photo-1552877158-e9c8c9d4cbfc?w=400&h=300&fit=crop",
  ],
};

export default function Menu() {
  const [activeTab, setActiveTab] = useState<'local' | 'continental'>('local');

  return (
    <section id="menu" className="py-20 px-6 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-12 text-center tracking-wide">Our Menu</h3>
        
        <div className="flex justify-center gap-4 mb-12 flex-wrap">
          <button
            onClick={() => setActiveTab('local')}
            className={`px-8 py-3 rounded-lg font-semibold transition ${
              activeTab === 'local'
                ? 'bg-yellow-700 text-white hover:bg-yellow-800'
                : 'bg-white text-yellow-900 hover:bg-gray-100 border border-amber-300'
            }`}
          >
            Local Ghanaian
          </button>
          <button
            onClick={() => setActiveTab('continental')}
            className={`px-8 py-3 rounded-lg font-semibold transition ${
              activeTab === 'continental'
                ? 'bg-yellow-700 text-white hover:bg-yellow-800'
                : 'bg-white text-yellow-900 hover:bg-gray-100 border border-amber-300'
            }`}
          >
            Continental
          </button>
        </div>

        {activeTab === 'local' && (
          <div className="space-y-8">
            <div>
              <h4 className="text-2xl font-bold text-yellow-900 mb-6">Local Starch Options</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {menuData.localStarch.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group cursor-pointer">
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img
                        src={menuImages.localStarch[idx]}
                        alt={item}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-emerald-900 font-semibold text-center">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-2xl font-bold text-yellow-900 mb-6">Local Mains</h4>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {menuData.localMains.map((item, idx) => (
                  <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group cursor-pointer">
                    <div className="relative h-48 overflow-hidden bg-gray-200">
                      <img
                        src={menuImages.localMains[idx]}
                        alt={item}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-emerald-900 font-semibold text-center">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'continental' && (
          <div>
            <h4 className="text-2xl font-bold text-yellow-900 mb-6">Continental Starch Options</h4>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {menuData.continentalStarch.map((item, idx) => (
                <div key={idx} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition group cursor-pointer">
                  <div className="relative h-48 overflow-hidden bg-gray-200">
                    <img
                      src={menuImages.continental[idx]}
                      alt={item}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-emerald-900 font-semibold text-center">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
