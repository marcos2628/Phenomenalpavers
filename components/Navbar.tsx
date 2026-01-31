
import React, { useState } from 'react';
import { ViewType, SiteSettings } from '../types';

interface NavbarProps {
  currentView: ViewType;
  setCurrentView: (v: ViewType) => void;
  siteData: { settings: SiteSettings };
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setCurrentView, siteData }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { label: 'Home', view: 'HOME' as ViewType },
    { label: 'About', view: 'ABOUT' as ViewType },
    { label: 'Services', view: 'SERVICES' as ViewType },
    { label: 'Portfolio', view: 'PROJECTS' as ViewType },
    { label: 'Blog', view: 'BLOG' as ViewType },
    { label: 'Contact', view: 'CONTACT' as ViewType },
  ];

  return (
    <nav className="fixed w-full z-50 bg-white/95 backdrop-blur shadow-md h-16">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
        <div 
          className="flex items-center cursor-pointer space-x-2"
          onClick={() => setCurrentView('HOME')}
        >
          <div className="w-10 h-10 bg-blue-900 flex items-center justify-center rounded shadow-sm">
            <i className="fas fa-hammer text-white text-xl"></i>
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-heading font-bold text-xl text-blue-900 uppercase tracking-tight">
              {siteData.settings.companyName}
            </span>
          </div>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => setCurrentView(item.view)}
              className={`text-sm font-semibold transition-colors uppercase tracking-wider ${
                currentView === item.view ? 'text-blue-900 underline underline-offset-8 decoration-2' : 'text-gray-600 hover:text-blue-900'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button 
            onClick={() => setCurrentView('CONTACT')}
            className="bg-blue-900 text-white px-5 py-2 text-sm font-bold rounded shadow-lg hover:bg-blue-800 transition-all uppercase"
          >
            Get a Quote
          </button>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-blue-900 text-2xl" onClick={() => setIsOpen(!isOpen)}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 absolute w-full shadow-xl">
          <div className="flex flex-col p-4 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => { setCurrentView(item.view); setIsOpen(false); }}
                className={`text-left text-lg font-bold uppercase ${currentView === item.view ? 'text-blue-900' : 'text-gray-600'}`}
              >
                {item.label}
              </button>
            ))}
            <button 
                onClick={() => { setCurrentView('CONTACT'); setIsOpen(false); }}
                className="w-full bg-blue-900 text-white py-3 font-bold rounded uppercase"
            >
                Get a Quote
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
