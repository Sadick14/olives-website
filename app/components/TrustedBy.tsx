'use client';

export default function TrustedBy() {
  const companies = [
    { name: 'Ghana Tourism Board', logo: 'https://images.unsplash.com/photo-1540575467063-178f50002cbc?w=100&h=100&fit=crop' },
    { name: 'Event Ghana', logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop' },
    { name: 'Accra Hotels', logo: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=100&h=100&fit=crop' },
    { name: 'Premium Events', logo: 'https://images.unsplash.com/photo-1460925895917-adf4e565db18?w=100&h=100&fit=crop' },
    { name: 'Wedding Awards', logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=100&h=100&fit=crop' },
  ];

  return (
    <section className="py-8 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <p className="text-center text-gray-500 text-sm mb-6">Trusted by</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
          {companies.map((company, idx) => (
            <div key={idx} className="text-center">
              <img
                src={company.logo}
                alt={company.name}
                className="w-16 h-16 object-cover rounded-lg grayscale hover:grayscale-0 transition"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

