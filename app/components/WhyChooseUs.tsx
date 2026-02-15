import { whyChooseUs } from '@/lib/menuData';
import { HiCheckCircle } from 'react-icons/hi';

export default function WhyChooseUs() {
  return (
    <section className="py-20 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-12 text-center tracking-wide">Why Choose Us</h3>
        
        <div className="grid md:grid-cols-2 gap-6">
          {whyChooseUs.map((reason, idx) => (
            <div key={idx} className="flex items-start gap-4 bg-amber-50 p-6 rounded-lg">
              <HiCheckCircle className="text-3xl flex-shrink-0 text-emerald-700" />
              <p className="text-lg font-semibold text-emerald-900">{reason}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-amber-100 border-2 border-emerald-700 rounded-lg p-8 text-center">
          <p className="text-lg text-emerald-900">
            With years of experience and a passion for excellence, Olives Luxury Event Catering is committed to making your event truly special.
          </p>
        </div>
      </div>
    </section>
  );
}
