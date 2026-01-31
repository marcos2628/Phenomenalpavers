
import React from 'react';
import { Service } from '../types';

const Services: React.FC<{ siteData: any }> = ({ siteData }) => {
  return (
    <div className="pb-20">
      <div className="bg-blue-900 py-24 text-white text-center">
        <h1 className="text-5xl font-heading font-bold mb-4">Our Services</h1>
        <p className="text-xl text-blue-100">Professional Solutions for Every Outdoor Need</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-20">
        <div className="space-y-24">
          {siteData.services.map((service: Service, idx: number) => (
            <div key={service.id} className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
              <div className="flex-1">
                <div className="inline-block px-4 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-bold uppercase tracking-widest mb-4">Service {idx + 1}</div>
                <h2 className="text-3xl font-heading font-bold mb-6 uppercase text-gray-900">{service.title}</h2>
                <p className="text-gray-600 mb-8 leading-relaxed text-lg">{service.description}</p>
                <div className="grid grid-cols-2 gap-4">
                   <div className="flex items-center space-x-2 text-blue-800 font-semibold">
                     <i className="fas fa-check-circle"></i>
                     <span>Free On-Site Estimate</span>
                   </div>
                   <div className="flex items-center space-x-2 text-blue-800 font-semibold">
                     <i className="fas fa-check-circle"></i>
                     <span>Custom Design Plans</span>
                   </div>
                </div>
              </div>
              <div className="flex-1 w-full">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-80 object-cover rounded-2xl shadow-lg border-4 border-white"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 bg-gray-900 rounded-3xl p-12 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600 rounded-full blur-[100px] opacity-20 -mr-32 -mt-32"></div>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-heading font-bold mb-6 uppercase">Need a Custom Solution?</h2>
              <p className="text-gray-400 mb-8 text-lg">
                We also handle demolition, concrete work, and large-scale commercial pavers projects. No project is too complex for our engineering team.
              </p>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
                <li className="flex items-center space-x-2"><i className="fas fa-plus-circle text-blue-400"></i> <span>Concrete Pumping</span></li>
                <li className="flex items-center space-x-2"><i className="fas fa-plus-circle text-blue-400"></i> <span>Structure Demolition</span></li>
                <li className="flex items-center space-x-2"><i className="fas fa-plus-circle text-blue-400"></i> <span>Landscape Integration</span></li>
                <li className="flex items-center space-x-2"><i className="fas fa-plus-circle text-blue-400"></i> <span>Commercial Retaining Walls</span></li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-white/5 backdrop-blur p-8 rounded-2xl border border-white/10 inline-block">
                <p className="text-2xl font-bold mb-4">Start your quote today</p>
                <p className="text-blue-400 text-4xl font-bold mb-6 tracking-tight">{siteData.settings.phone}</p>
                <button className="bg-blue-600 hover:bg-blue-700 w-full py-4 rounded-xl font-bold uppercase transition-all shadow-xl">Contact Sales</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
