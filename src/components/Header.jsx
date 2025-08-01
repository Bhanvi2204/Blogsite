import React, { useState, useEffect } from 'react';
import { Menu, X, Search, User } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white shadow-lg py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <h1 className={`text-2xl font-bold transition-colors duration-300 ${
              isScrolled ? 'text-gray-900' : 'text-white'
            }`}>
              Flavor & Style
            </h1>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className={`hover:text-orange-500 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Home</a>
            <a href="#food" className={`hover:text-orange-500 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Food</a>
            <a href="#fashion" className={`hover:text-pink-500 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Fashion</a>
            <a href="#about" className={`hover:text-gray-600 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>About</a>
            <a href="#contact" className={`hover:text-gray-600 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>Contact</a>
          </nav>

          {/* Search and User Icons */}
          <div className="hidden md:flex items-center space-x-4">
            <button className={`p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>
              <Search size={20} />
            </button>
            <button className={`p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}>
              <User size={20} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden p-2 rounded-md ${
              isScrolled ? 'text-gray-700' : 'text-white'
            }`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4 pt-4">
              <a href="#home" className="text-gray-700 hover:text-orange-500 transition-colors duration-200">Home</a>
              <a href="#food" className="text-gray-700 hover:text-orange-500 transition-colors duration-200">Food</a>
              <a href="#fashion" className="text-gray-700 hover:text-pink-500 transition-colors duration-200">Fashion</a>
              <a href="#about" className="text-gray-700 hover:text-gray-600 transition-colors duration-200">About</a>
              <a href="#contact" className="text-gray-700 hover:text-gray-600 transition-colors duration-200">Contact</a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;