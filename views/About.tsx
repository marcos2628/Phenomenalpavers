
import React from 'react';

const About: React.FC<{ siteData: any }> = ({ siteData }) => {
  return (
    <div className="pb-20">
      <div className="bg-blue-900 py-24 text-white text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">About Us</h1>
        <p className="text-xl text-blue-100">Quality and Integrity in Every Project</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold mb-6 text-blue-900 uppercase">Florida's Premier Outdoor Specialists</h2>
          <p className="text-gray-600 mb-6 leading-relaxed">
            Founded with a passion for high-quality craftsmanship, <strong>{siteData.settings.companyName}</strong> has grown from a small family operation to one of Florida's most trusted names in pool remodeling and paver installation.
          </p>
          <p className="text-gray-600 mb-6 leading-relaxed">
            We specialize in bringing sophisticated design and durable construction to every backyard. Our team is comprised of seasoned professionals who understand that your home is your greatest investment. That's why we treat every project as if it were our own home.
          </p>
          <div className="grid grid-cols-2 gap-4 mt-8">
            <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-100">
              <span className="text-3xl font-bold text-blue-900 block">500+</span>
              <span className="text-xs uppercase font-semibold text-gray-500">Completed Projects</span>
            </div>
            <div className="bg-gray-50 p-6 rounded-lg text-center border border-gray-100">
              <span className="text-3xl font-bold text-blue-900 block">100%</span>
              <span className="text-xs uppercase font-semibold text-gray-500">Satisfaction Rate</span>
            </div>
          </div>
        </div>
        <div>
          <img 
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop" 
            alt="Our Team in Action"
            className="rounded-2xl shadow-xl"
          />
        </div>
      </div>

      <section className="bg-gray-50 mt-20 py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-heading font-bold mb-12 text-center uppercase text-blue-900">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { icon: 'fa-hard-hat', title: 'Professionalism', desc: 'Uniformed staff, clean job sites, and clear communication throughout the process.' },
              { icon: 'fa-shield-alt', title: 'Quality Assurance', desc: 'We only use top-tier pavers and finishes that carry long-term manufacturer warranties.' },
              { icon: 'fa-handshake', title: 'Reliability', desc: 'We show up when we say we will and finish projects on the agreed-upon schedule.' }
            ].map((v, i) => (
              <div key={i} className="bg-white p-10 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <i className={`fas ${v.icon} text-4xl text-blue-600 mb-6`}></i>
                <h3 className="text-xl font-bold mb-4">{v.title}</h3>
                <p className="text-gray-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
