import React, { useState } from 'react';
import { Mail, Send } from 'lucide-react';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="py-20 bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="flex justify-center mb-6">
          <Mail className="text-orange-400" size={48} />
        </div>
        
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
          Never Miss a Recipe or Trend
        </h2>
        
        <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
          Join our community of food lovers and fashion enthusiasts. Get the latest recipes, style tips, and exclusive content delivered to your inbox.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="flex-1 px-6 py-4 rounded-full text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50 transition-all duration-200"
            required
          />
          <button
            type="submit"
            disabled={isSubscribed}
            className={`px-8 py-4 rounded-full font-medium transition-all duration-300 transform hover:scale-105 hover:shadow-lg flex items-center justify-center ${
              isSubscribed 
                ? 'bg-green-500 text-white' 
                : 'bg-orange-500 text-white hover:bg-orange-600'
            }`}
          >
            {isSubscribed ? (
              <>
                <span>Subscribed!</span>
              </>
            ) : (
              <>
                <span>Subscribe</span>
                <Send size={18} className="ml-2" />
              </>
            )}
          </button>
        </form>

        <p className="text-gray-400 text-sm mt-4">
          No spam, unsubscribe at any time. We respect your privacy.
        </p>
      </div>
    </section>
  );
};

export default Newsletter;