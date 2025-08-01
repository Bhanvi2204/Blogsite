import React from 'react';
import { ArrowRight, ChefHat, Sparkles } from 'lucide-react';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-20000 ease-out hover:scale-105"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&fit=crop)'
        }}
      ></div>
      
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center items-center space-x-4 mb-6">
          <ChefHat className="text-orange-400" size={32} />
          <Sparkles className="text-pink-400" size={32} />
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
          Flavor & Style
        </h1>
        
        <p className="text-xl md:text-2xl mb-8 font-light leading-relaxed max-w-2xl mx-auto">
          Where culinary adventures meet fashion inspiration. Discover the latest trends in food and style.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <a 
            href="#food"
            className="inline-flex items-center px-8 py-4 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Explore Food
            <ArrowRight className="ml-2" size={20} />
          </a>
          <a 
            href="#fashion"
            className="inline-flex items-center px-8 py-4 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            Discover Fashion
            <ArrowRight className="ml-2" size={20} />
          </a>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;