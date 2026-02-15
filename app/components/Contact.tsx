'use client';

import { useState } from 'react';
import { HiMail, HiPhone } from 'react-icons/hi';
import { MdLocationOn } from 'react-icons/md';
import { FiFacebook, FiInstagram, FiTwitter, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError(''); // Clear error when user starts typing
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setSubmitted(true);
        setSubmittedEmail(formData.email);
        // Reset form after 2 seconds
        setTimeout(() => {
          setFormData({ name: '', email: '', phone: '', eventDate: '', guestCount: '', message: '' });
        }, 2000);
      } else {
        setError(data.error || 'Failed to send request. Please try again.');
      }
    } catch (err) {
      console.error('Form submission error:', err);
      setError('An error occurred. Please try again or call us directly.');
    } finally {
      setLoading(false);
      // Auto-hide success message after 5 seconds
      if (!error) {
        setTimeout(() => setSubmitted(false), 5000);
      }
    }
  };

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-amber-50 to-white">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-4xl md:text-5xl font-bold text-amber-900 mb-8 text-center tracking-wide">Contact Us</h3>
        <p className="text-lg text-gray-700 text-center mb-16">
          Let's cater your next event with excellence. Get in touch to request a quote or make a booking.
        </p>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl text-yellow-700">
                  <HiPhone />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-yellow-900 mb-2">Phone</h4>
                  <p className="text-gray-700 text-lg font-semibold">+233 (0) 123 456 789</p>
                  <p className="text-gray-600">Available 9 AM - 6 PM daily</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl text-yellow-700">
                  <HiMail />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-yellow-900 mb-2">Email</h4>
                  <p className="text-gray-700 text-lg font-semibold">info@olivescatering.com</p>
                  <p className="text-gray-600">We'll respond within 24 hours</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition">
              <div className="flex items-start gap-4">
                <div className="text-4xl text-yellow-700">
                  <MdLocationOn />
                </div>
                <div>
                  <h4 className="text-xl font-bold text-yellow-900 mb-2">Location</h4>
                  <p className="text-gray-700 text-lg font-semibold">Accra, Ghana</p>
                  <p className="text-gray-600">Serving Greater Accra & surrounding areas</p>
                </div>
              </div>
            </div>

            <div className="bg-amber-100 border-2 border-yellow-700 p-6 rounded-lg">
              <h4 className="text-lg font-bold text-yellow-900 mb-3">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 bg-yellow-700 text-white rounded-full flex items-center justify-center hover:bg-yellow-800 transition text-2xl">
                  <FiFacebook />
                </a>
                <a href="#" className="w-12 h-12 bg-yellow-700 text-white rounded-full flex items-center justify-center hover:bg-yellow-800 transition text-2xl">
                  <FiInstagram />
                </a>
                <a href="#" className="w-12 h-12 bg-yellow-700 text-white rounded-full flex items-center justify-center hover:bg-yellow-800 transition text-2xl">
                  <FiTwitter />
                </a>
                <a href="#" className="w-12 h-12 bg-yellow-700 text-white rounded-full flex items-center justify-center hover:bg-yellow-800 transition text-2xl">
                  <FiLinkedin />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            {submitted && (
              <div className="mb-6 p-4 bg-emerald-100 border border-emerald-400 text-emerald-700 rounded-lg">
                <p className="font-semibold">✓ Success! Your quote request has been sent.</p>
                <p className="text-sm">A confirmation email has been sent to <strong>{submittedEmail}</strong>. Our team will contact you within 24 hours with your personalized quote.</p>
              </div>
            )}

            {error && (
              <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
                <p className="font-semibold">Error</p>
                <p className="text-sm">{error}</p>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Your Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-amber-100 transition"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Email Address *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-amber-100 transition"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-amber-100 transition"
                  placeholder="+233 (0) 123 456 789"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Event Date</label>
                <input
                  type="date"
                  name="eventDate"
                  value={formData.eventDate}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-yellow-700 focus:ring-2 focus:ring-amber-100 transition"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Number of Guests</label>
                <input
                  type="number"
                  name="guestCount"
                  value={formData.guestCount}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-amber-100 transition"
                  placeholder="100"
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-emerald-900 mb-2">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className="w-full px-4 py-3 border border-amber-300 rounded-lg focus:outline-none focus:border-emerald-700 focus:ring-2 focus:ring-amber-100 transition"
                  placeholder="Tell us about your event, menu preferences, and any special requirements..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-yellow-700 text-white py-3 rounded-lg hover:bg-yellow-800 transition font-semibold disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <span className="inline-block animate-spin w-5 h-5">
                      <svg className="w-5 h-5 border-2 border-white border-t-transparent rounded-full" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    </span>
                    Sending...
                  </>
                ) : (
                  'Request a Quote'
                )}
              </button>

              <p className="text-xs text-gray-600 text-center">
                We respect your privacy. Your information will only be used to contact you about your event.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
