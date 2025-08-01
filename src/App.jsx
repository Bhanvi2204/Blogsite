import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import FeaturedPosts from './components/FeaturedPosts';
import FoodSection from './components/FoodSection';
import FashionSection from './components/FashionSection';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <FeaturedPosts />
      <FoodSection />
      <FashionSection />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;