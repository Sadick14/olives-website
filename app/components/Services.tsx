import { services } from '@/lib/menuData';

export default function Services() {
  return (
    <section id="services" className="py-20 px-6 bg-amber-50">
      <div className="max-w-7xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-16 text-center tracking-wide">Our Services</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-8">
              <h4 className="text-2xl font-bold text-yellow-900 mb-4">{service.title}</h4>
              <p className="text-gray-700 leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
