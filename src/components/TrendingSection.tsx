import React from 'react';
import { Star, Heart } from 'lucide-react';

const TrendingSection = () => {
  const products = [
    {
      id: 1,
      name: 'VARIETY PACK',
      price: 29.95,
      image: '/retro-cocktails-b12b00d.jpg',
      color: 'from-purple-400 to-pink-400'
    },
    {
      id: 2,
      name: 'SUMMER PACK',
      price: 39.95,
      originalPrice: 44.95,
      discount: 'Save 11%',
      image: '/Tequila-sunrise-fb8b3ab.jpg',
      color: 'from-yellow-400 to-orange-400'
    },
    {
      id: 3,
      name: 'LOVELY VARIETY PACK - COCKTAIL BOMBS',
      price: 29.95,
      image: '/retro-cocktails-b12b00d.jpg',
      color: 'from-pink-400 to-red-400'
    },
    {
      id: 4,
      name: 'PEACH BELLINI - COCKTAIL BOMB',
      price: 19.95,
      priceFrom: true,
      image: '/Tequila-sunrise-fb8b3ab.jpg',
      color: 'from-orange-400 to-pink-400'
    },
    {
      id: 5,
      name: 'MYSTERY BOX (LIMITED EDITION) - $60 VALUE',
      price: 60.00,
      image: '/retro-cocktails-b12b00d.jpg',
      color: 'from-green-400 to-blue-400'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">TRENDING NOW</h2>
          <div className="flex space-x-3">
            <button className="px-6 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 transition-colors duration-200">
              BEST SELLERS
            </button>
            <button className="px-6 py-2 text-gray-600 hover:text-gray-900 transition-colors duration-200">
              COCKTAIL BOMBS
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {products.map((product) => (
            <div key={product.id} className="group relative">
              {/* Product Card */}
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                {/* Discount Badge */}
                {product.discount && (
                  <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.discount}
                  </div>
                )}
                
                {/* Wishlist Button */}
                <button className="absolute top-3 right-3 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-white">
                  <Heart size={16} className="text-gray-600 hover:text-red-500 transition-colors duration-200" />
                </button>

                {/* Product Image Container */}
                <div className={`h-64 bg-gradient-to-br ${product.color} p-6 relative overflow-hidden`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl shadow-lg transform hover:rotate-3 transition-transform duration-300"
                  />
                  
                  {/* Floating Elements */}
                  <div className="absolute top-4 right-4 w-8 h-8 bg-white/20 rounded-full animate-pulse"></div>
                  <div className="absolute bottom-4 left-4 w-6 h-6 bg-white/30 rounded-full animate-bounce"></div>
                </div>

                {/* Product Info */}
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 group-hover:text-blue-600 transition-colors duration-200">
                    {product.name}
                  </h3>
                  
                  <div className="flex items-center space-x-2">
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={12} className="text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">(127)</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <span className="text-lg font-bold text-gray-900">
                        {product.priceFrom && 'From '}${product.price}
                      </span>
                      {product.originalPrice && (
                        <span className="text-sm text-gray-500 line-through">
                          ${product.originalPrice}
                        </span>
                      )}
                    </div>
                  </div>
                  
                  <button className="w-full bg-gradient-to-r from-pink-500 to-purple-500 text-white py-2 rounded-lg font-semibold hover:from-pink-600 hover:to-purple-600 transform hover:scale-105 transition-all duration-200 shadow-lg">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingSection;