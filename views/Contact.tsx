
import React, { useState } from 'react';

const Contact: React.FC<{ siteData: any }> = ({ siteData }) => {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    siteData.addMessage(formData);
    setSubmitted(true);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <div className="pb-20">
      <div className="bg-blue-900 py-24 text-white text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-blue-100">Start your outdoor transformation today</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Info Column */}
        <div className="space-y-8">
          <div>
            <h2 className="text-2xl font-heading font-bold text-blue-900 mb-6 uppercase">Get In Touch</h2>
            <p className="text-gray-600 mb-8">
              We're ready to discuss your project. Fill out the form or give us a call to schedule your free on-site consultation.
            </p>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-lg text-blue-900">
              <i className="fas fa-phone-alt"></i>
            </div>
            <div>
              <h4 className="font-bold">Phone Number</h4>
              <p className="text-gray-600">{siteData.settings.phone}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-lg text-blue-900">
              <i className="fas fa-envelope"></i>
            </div>
            <div>
              <h4 className="font-bold">Email Address</h4>
              <p className="text-gray-600">{siteData.settings.email}</p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 flex items-center justify-center rounded-lg text-blue-900">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div>
              <h4 className="font-bold">Office Location</h4>
              <p className="text-gray-600">{siteData.settings.address}</p>
            </div>
          </div>
        </div>

        {/* Form Column */}
        <div className="lg:col-span-2 bg-white p-8 md:p-12 rounded-2xl shadow-xl border border-gray-100">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">
                <i className="fas fa-check"></i>
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900">Message Received!</h3>
              <p className="text-gray-600 mb-8">Thank you for reaching out. One of our specialists will contact you within 24 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="bg-blue-900 text-white px-8 py-3 rounded font-bold uppercase"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Full Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="(555) 000-0000"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Email Address</label>
                <input 
                  required
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 uppercase mb-2">Project Details</label>
                <textarea 
                  required
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  placeholder="Describe what you're looking for (e.g., Pool remodeling, new driveway, etc.)"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all"
                ></textarea>
              </div>
              <button 
                type="submit" 
                className="w-full bg-blue-900 text-white py-4 rounded-lg font-bold text-lg uppercase shadow-xl hover:bg-blue-800 transition-all"
              >
                Send Request &rarr;
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Map Section */}
      <div className="max-w-7xl mx-auto px-4 mt-20 h-96 rounded-2xl overflow-hidden shadow-lg border border-gray-200">
        <iframe 
          title="Florida Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m13!1m2!1s0x88e773d8f5038661%3A0x633d7b439c086433!2sOrlando%2C%20FL!5e0!3m2!1sen!2sus!4v1714150000000!5m2!1sen!2sus" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen={true} 
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default Contact;
