import React from 'react';
import { ChefHat, Clock, Users, Star } from 'lucide-react';

const FoodSection = () => {
  const foodPosts = [
    {
      id: 1,
      title: "Mediterranean Bowl with Quinoa",
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      cookTime: "25 min",
      servings: "4",
      difficulty: "Easy",
      rating: 4.8
    },
    {
      id: 2,
      title: "Artisanal Sourdough Bread",
      image: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      cookTime: "4 hours",
      servings: "8",
      difficulty: "Advanced",
      rating: 4.9
    },
    {
      id: 3,
      title: "Thai Green Curry",
      image: "https://images.pexels.com/photos/2347311/pexels-photo-2347311.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      cookTime: "35 min",
      servings: "6",
      difficulty: "Medium",
      rating: 4.7
    },
    {
      id: 4,
      title: "Chocolate Lava Cake",
      image: "https://images.pexels.com/photos/291528/pexels-photo-291528.jpeg?auto=compress&cs=tinysrgb&w=500&h=300&fit=crop",
      cookTime: "20 min",
      servings: "2",
      difficulty: "Medium",
      rating: 4.9
    }
  ];

  return (
    <section id="food" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex justify-center mb-4">
            <ChefHat className="text-orange-500" size={48} />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Culinary Adventures
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            From quick weeknight dinners to elaborate weekend projects, discover recipes that will transform your kitchen into a culinary haven.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {foodPosts.map((post) => (
            <div 
              key={post.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white bg-opacity-90 backdrop-blur-sm px-2 py-1 rounded-full flex items-center">
                  <Star className="text-yellow-500 fill-current" size={14} />
                  <span className="text-sm font-medium ml-1">{post.rating}</span>
                </div>
              </div>
              
              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors duration-200">
                  {post.title}
                </h3>
                
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Clock size={16} className="mr-2 text-orange-500" />
                    <span>{post.cookTime}</span>
                  </div>
                  <div className="flex items-center">
                    <Users size={16} className="mr-2 text-orange-500" />
                    <span>{post.servings} servings</span>
                  </div>
                  <div className="flex items-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      post.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                      post.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {post.difficulty}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="px-8 py-4 bg-orange-500 text-white rounded-full hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg font-medium">
            View All Recipes
          </button>
        </div>
      </div>
    </section>
  );
};

export default FoodSection;