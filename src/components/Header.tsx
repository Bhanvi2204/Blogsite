import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, Instagram, Twitter, Facebook } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-orange-400 to-pink-600 rounded-full"></div>
            <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-pink-600 bg-clip-text text-transparent">
              Savor & Style
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-orange-600 transition-colors duration-200">
              Home
            </Link>
            <Link to="/category/food" className="text-gray-700 hover:text-orange-600 transition-colors duration-200">
              Food
            </Link>
            <Link to="/category/fashion" className="text-gray-700 hover:text-pink-600 transition-colors duration-200">
              Fashion
            </Link>
            <button className="text-gray-700 hover:text-orange-600 transition-colors duration-200">
              <Search size={20} />
            </button>
          </nav>

          {/* Social Links */}
          <div className="hidden md:flex items-center space-x-4">
            <a href="#" className="text-gray-400 hover:text-pink-600 transition-colors duration-200">
              <Instagram size={18} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-500 transition-colors duration-200">
              <Twitter size={18} />
            </a>
            <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors duration-200">
              <Facebook size={18} />
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100">
            <div className="flex flex-col space-y-4">
              <Link 
                to="/" 
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/category/food" 
                className="text-gray-700 hover:text-orange-600 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Food
              </Link>
              <Link 
                to="/category/fashion" 
                className="text-gray-700 hover:text-pink-600 transition-colors duration-200"
                onClick={() => setIsMenuOpen(false)}
              >
                Fashion
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;