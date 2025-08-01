import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';

const FeaturedPosts = () => {
  const featuredPosts = [
    {
      id: 1,
      title: "The Art of French Pastry Making",
      excerpt: "Discover the secrets behind creating perfect croissants and delicate macarons from master pastry chefs.",
      image: "https://images.pexels.com/photos/1120718/pexels-photo-1120718.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      author: "Sophie Laurent",
      date: "Dec 15, 2024",
      category: "Food",
      categoryColor: "bg-orange-500"
    },
    {
      id: 2,
      title: "Winter Fashion Trends 2024",
      excerpt: "Stay warm and stylish this winter with the latest fashion trends from Paris, Milan, and New York runways.",
      image: "https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      author: "Emma Chen",
      date: "Dec 12, 2024",
      category: "Fashion",
      categoryColor: "bg-pink-500"
    },
    {
      id: 3,
      title: "Farm-to-Table: Sustainable Cooking",
      excerpt: "Learn how to create delicious meals using locally sourced, organic ingredients while supporting your community.",
      image: "https://images.pexels.com/photos/1640772/pexels-photo-1640772.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop",
      author: "Marcus Green",
      date: "Dec 10, 2024",
      category: "Food",
      categoryColor: "bg-orange-500"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Featured Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Dive into our most popular articles covering the latest in culinary arts and fashion trends.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <article 
              key={post.id} 
              className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 group"
            >
              <div className="relative overflow-hidden">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className={`absolute top-4 left-4 ${post.categoryColor} text-white px-3 py-1 rounded-full text-sm font-medium`}>
                  {post.category}
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-orange-500 transition-colors duration-200">
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                      <User size={16} className="mr-1" />
                      {post.author}
                    </div>
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {post.date}
                    </div>
                  </div>
                </div>
                
                <button className="inline-flex items-center text-orange-500 hover:text-orange-600 font-medium transition-colors duration-200">
                  Read More
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform duration-200" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedPosts;