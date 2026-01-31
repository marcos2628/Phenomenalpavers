
import React from 'react';
import { ViewType, SiteSettings } from '../types';

interface FooterProps {
  siteData: { settings: SiteSettings };
  setCurrentView: (v: ViewType) => void;
}

const Footer: React.FC<FooterProps> = ({ siteData, setCurrentView }) => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div>
          <h3 className="text-2xl font-heading font-bold mb-6 text-blue-400">{siteData.settings.companyName}</h3>
          <p className="text-gray-400 mb-6">
            Premier pool remodeling and paver installation experts in Florida. Transforming residential and commercial spaces with quality and integrity.
          </p>
          <div className="flex space-x-4">
            <a href="#" className="w-10 h-10 bg-gray-800 flex items-center justify-center rounded-full hover:bg-blue-600 transition-colors">
              <i className="fab fa-facebook-f"></i>
            </a>
            <a href={siteData.settings.instagram} target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gray-800 flex items-center justify-center rounded-full hover:bg-pink-600 transition-colors">
              <i className="fab fa-instagram"></i>
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Services</h4>
          <ul className="space-y-3 text-gray-400">
            <li><button onClick={() => setCurrentView('SERVICES')} className="hover:text-white transition-colors">Pool Remodeling</button></li>
            <li><button onClick={() => setCurrentView('SERVICES')} className="hover:text-white transition-colors">Paver Installation</button></li>
            <li><button onClick={() => setCurrentView('SERVICES')} className="hover:text-white transition-colors">Driveway Repair</button></li>
            <li><button onClick={() => setCurrentView('SERVICES')} className="hover:text-white transition-colors">Patio Design</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Quick Links</h4>
          <ul className="space-y-3 text-gray-400">
            <li><button onClick={() => setCurrentView('ABOUT')} className="hover:text-white transition-colors">About Our Team</button></li>
            <li><button onClick={() => setCurrentView('PROJECTS')} className="hover:text-white transition-colors">View Gallery</button></li>
            <li><button onClick={() => setCurrentView('CONTACT')} className="hover:text-white transition-colors">Get A Free Quote</button></li>
            <li><button onClick={() => setCurrentView('ADMIN')} className="hover:text-white transition-colors text-xs opacity-50">Admin Login</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider">Contact Us</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start space-x-3">
              <i className="fas fa-map-marker-alt text-blue-400 mt-1"></i>
              <span>{siteData.settings.address}</span>
            </li>
            <li className="flex items-center space-x-3">
              <i className="fas fa-phone text-blue-400"></i>
              <span>{siteData.settings.phone}</span>
            </li>
            <li className="flex items-center space-x-3">
              <i className="fas fa-envelope text-blue-400"></i>
              <span>{siteData.settings.email}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        &copy; {new Date().getFullYear()} {siteData.settings.companyName}. All Rights Reserved. Licensed & Insured.
      </div>
    </footer>
  );
};

export default Footer;
