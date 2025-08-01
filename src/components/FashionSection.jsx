import React from 'react';
import { Sparkles, Heart, ShoppingBag, TrendingUp } from 'lucide-react';

const FashionSection = () => {
  const fashionPosts = [
    {
      id: 1,
      title: "Minimalist Wardrobe Essentials",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Trending",
      likes: 1240
    },
    {
      id: 2,
      title: "Sustainable Fashion Choices",
      image: "https://images.pexels.com/photos/1040945/pexels-photo-1040945.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Eco-Friendly",
      likes: 892
    },
    {
      id: 3,
      title: "Street Style from Milan",
      image: "https://images.pexels.com/photos/1126993/pexels-photo-1126993.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Street Style",
      likes: 2156
    },
    {
      id: 4,
      title: "Evening Wear Elegance",
      image: "https://images.pexels.com/photos/1148952/pexels-photo-1148952.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Formal",
      likes: 1587
    },
    {
      id: 5,
      title: "Color Coordination Guide",
      image: "https://images.pexels.com/photos/1065084/pexels-photo-1065084.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Style Tips",
      likes: 945
    },
    {
      id: 6,
      title: "Accessories That Transform",
      image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=500&h=600&fit=crop",
      tag: "Accessories",
      likes: 1324
    }
  ];

  return (
    <section id="fashion" className="py-20 bg-gradient-to-br from-pink-50 to-purple-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <Sparkles className="text-pink-500" size={48} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Fashion Forward
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Stay ahead of the curve with the latest fashion trends, styling tips, and wardrobe inspiration from around the globe.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fashionPosts.map((post, index) => (
            <div 
              key={post.id}
              className={`group cursor-pointer ${
                index === 0 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
            >
              <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className={`w-full object-cover group-hover:scale-110 transition-transform duration-700 ${
                    index === 0 ? 'h-96 md:h-full' : 'h-80'
                  }`}
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300"></div>
                
                {/* Tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-pink-500 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center">
                    <TrendingUp size={14} className="mr-1" />
                    {post.tag}
                  </span>
                </div>
                
                {/* Like Button */}
                <div className="absolute top-4 right-4">
                  <button className="bg-white bg-opacity-90 backdrop-blur-sm p-2 rounded-full hover:bg-pink-500 hover:text-white transition-all duration-200 group">
                    <Heart size={18} className="group-hover:fill-current" />
                  </button>
                </div>
                
                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black to-transparent">
                  <h3 className="text-white text-xl font-bold mb-2 group-hover:text-pink-300 transition-colors duration-200">
                    {post.title}
                  </h3>
                  <div className="flex items-center justify-between text-white text-sm">
                    <div className="flex items-center">
                      <Heart size={16} className="mr-1 text-pink-400 fill-current" />
                      <span>{post.likes.toLocaleString()}</span>
                    </div>
                    <button className="flex items-center bg-pink-500 bg-opacity-80 hover:bg-opacity-100 px-3 py-1 rounded-full transition-all duration-200">
                      <ShoppingBag size={14} className="mr-1" />
                      Shop Look
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-medium">
            Explore All Styles
          </button>
        </div>
      </div>
    </section>
  );
};

export default FashionSection;