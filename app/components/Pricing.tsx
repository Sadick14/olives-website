'use client';

export default function Pricing() {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 px-6 bg-amber-50">
      <div className="max-w-4xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-12 text-center tracking-wide">Pricing & Packages</h3>
        <p className="text-lg text-gray-700 text-center mb-8">
          We offer flexible catering packages tailored to your event.
        </p>
        
        <div className="bg-white rounded-lg shadow-lg p-10 mb-12">
          <div className="text-center space-y-6">
            <h4 className="text-2xl font-bold text-emerald-900">Sample Buffet Package</h4>
            <div className="border-t-2 border-b-2 border-amber-300 py-6">
              <p className="text-gray-700 mb-4">Full-service catering for 100 people</p>
              <p className="text-5xl font-bold text-yellow-700">GHC 10,000</p>
              <p className="text-sm text-gray-600 mt-2">Starting price</p>
            </div>
            <p className="text-gray-700 italic">
              Final pricing may vary based on menu selection, guest count, and event requirements.
            </p>
            <button 
              onClick={scrollToContact}
              className="mt-8 bg-yellow-700 text-white px-8 py-3 rounded-lg hover:bg-yellow-800 transition font-medium text-lg"
            >
              Get a Custom Quote
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition">
            <h5 className="text-lg font-bold text-emerald-900 mb-2">Flexible Portions</h5>
            <p className="text-gray-700">Customize servings to fit your budget</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition">
            <h5 className="text-lg font-bold text-emerald-900 mb-2">Menu Selection</h5>
            <p className="text-gray-700">Choose from our full menu or create custom combinations</p>
          </div>
          <div className="bg-white rounded-lg p-6 text-center shadow-md hover:shadow-lg transition">
            <h5 className="text-lg font-bold text-emerald-900 mb-2">Full Service</h5>
            <p className="text-gray-700">Setup, service, and cleanup included</p>
          </div>
        </div>
      </div>
    </section>
  );
}
