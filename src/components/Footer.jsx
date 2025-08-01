import React from 'react';
import { Instagram, Facebook, Twitter, Youtube, ChefHat, Sparkles, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-4">
              <ChefHat className="text-orange-400 mr-2" size={24} />
              <Sparkles className="text-pink-400 mr-3" size={24} />
              <h3 className="text-2xl font-bold">Flavor & Style</h3>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your ultimate destination for culinary inspiration and fashion trends. Where taste meets style in perfect harmony.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-400 transition-colors duration-200">
                <Instagram size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors duration-200">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors duration-200">
                <Twitter size={24} />
              </a>
              <a href="#" className="text-gray-400 hover:text-red-400 transition-colors duration-200">
                <Youtube size={24} />
              </a>
            </div>
          </div>

          {/* Food Section */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-orange-400">Food</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Recipes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Cooking Tips</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Restaurant Reviews</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Nutrition Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Kitchen Tools</a></li>
            </ul>
          </div>

          {/* Fashion Section */}
          <div>
            <h4 className="text-lg font-bold mb-6 text-pink-400">Fashion</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Style Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Trend Reports</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Outfit Ideas</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Shopping Guide</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Size Guide</a></li>
            </ul>
          </div>

          {/* Contact Section */}
          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-center">
                <Mail className="text-gray-400 mr-3" size={18} />
                <span className="text-gray-400">hello@flavorandstyle.com</span>
              </div>
              <div className="flex items-center">
                <Phone className="text-gray-400 mr-3" size={18} />
                <span className="text-gray-400">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <MapPin className="text-gray-400 mr-3" size={18} />
                <span className="text-gray-400">New York, NY</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            &copy; 2024 Flavor & Style. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm">
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Terms of Service</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;