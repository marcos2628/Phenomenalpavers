
import React from 'react';
import { ViewType, Service } from '../types';

interface HomeProps {
  setCurrentView: (v: ViewType) => void;
  siteData: any;
}

const Home: React.FC<HomeProps> = ({ setCurrentView, siteData }) => {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=2070&auto=format&fit=crop" 
            className="w-full h-full object-cover"
            alt="Beautiful Florida Pool"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-black/40"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 w-full text-white">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-7xl font-heading font-bold mb-6 animate-fade-in-up leading-tight">
              {siteData.settings.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {siteData.settings.heroSubTitle}
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setCurrentView('CONTACT')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded font-bold text-lg uppercase transition-all shadow-xl"
              >
                Estimate My Project
              </button>
              <button 
                onClick={() => setCurrentView('PROJECTS')}
                className="bg-white/10 backdrop-blur hover:bg-white/20 text-white border border-white/30 px-8 py-4 rounded font-bold text-lg uppercase transition-all"
              >
                View Our Work
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="bg-blue-900 py-6">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap justify-around items-center gap-8 text-white/80 font-heading">
          <div className="flex items-center space-x-2"><i className="fas fa-check-circle text-blue-400"></i> <span>Licensed & Insured</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-star text-blue-400"></i> <span>5-Star Rated Service</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-certificate text-blue-400"></i> <span>Quality Craftsmanship</span></div>
          <div className="flex items-center space-x-2"><i className="fas fa-clock text-blue-400"></i> <span>Prompt Completion</span></div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-4 uppercase">Our Expert Services</h2>
            <div className="w-24 h-1 bg-blue-600 mx-auto mb-6"></div>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">
              From demolition to final finishing, we provide comprehensive outdoor renovation solutions across Florida.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {siteData.services.slice(0, 4).map((service: Service) => (
              <div key={service.id} className="group bg-gray-50 rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100">
                <div className="h-48 overflow-hidden relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute top-4 left-4 w-12 h-12 bg-blue-900 flex items-center justify-center rounded-lg shadow-lg">
                    <i className={`fas ${service.icon} text-white text-xl`}></i>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">{service.description}</p>
                  <button onClick={() => setCurrentView('SERVICES')} className="text-blue-900 font-bold text-sm hover:underline uppercase tracking-wider">Learn More &rarr;</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-heading font-bold text-gray-900 mb-6 uppercase">Why Florida Chooses Phenomenal Pavers</h2>
            <p className="text-gray-600 mb-8 text-lg">
              We understand the unique challenges of Florida's environment—from the intense sun and humidity to the torrential rains. Our installations are built to last and maintain their beauty for years.
            </p>
            <div className="space-y-6">
              {[
                { title: 'Local Expertise', desc: 'Proudly serving Orlando, Tampa, Miami, and surrounding areas with specialized local knowledge.' },
                { title: 'Premium Materials', desc: 'We source the highest grade pavers and finishing materials specifically tested for the Florida climate.' },
                { title: 'Transparent Pricing', desc: 'No hidden fees. We provide detailed, honest estimates for every project, large or small.' }
              ].map((item, i) => (
                <div key={i} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 shadow-md">
                    <i className="fas fa-check"></i>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1">{item.title}</h4>
                    <p className="text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <img 
               src="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=2070&auto=format&fit=crop" 
               className="rounded-2xl shadow-2xl z-10 relative"
               alt="Quality Workmanship"
             />
             <div className="absolute -bottom-8 -left-8 bg-blue-900 text-white p-8 rounded-2xl shadow-xl hidden md:block z-20">
               <span className="text-5xl font-bold block mb-1">15+</span>
               <span className="text-sm uppercase tracking-widest font-semibold">Years Experience</span>
             </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-blue-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-800 rounded-full -mr-32 -mt-32 opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold mb-8 uppercase">Ready to Start Your Transformation?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto">
            Get a free, no-obligation estimate for your pool remodel or paver project today. Our team is standing by to bring your vision to life.
          </p>
          <button 
            onClick={() => setCurrentView('CONTACT')}
            className="bg-white text-blue-900 hover:bg-gray-100 px-10 py-5 rounded-lg font-bold text-xl uppercase transition-all shadow-2xl"
          >
            Request A Free Quote Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;
