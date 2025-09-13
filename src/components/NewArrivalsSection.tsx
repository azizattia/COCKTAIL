import React from 'react';
import { ArrowRight } from 'lucide-react';

const NewArrivalsSection = () => {
  const features = [
    '1M+ Happy Customers',
    'Handmade in Canada',
    'Female Founded',
    'No Preservatives',
    'No Artificial Sweeteners'
  ];

  const newProducts = [
    {
      id: 1,
      name: 'AUTUMN FIZZ PACK',
      price: 29.95,
      image: '/Tequila-sunrise-fb8b3ab.jpg',
      color: 'from-orange-500 to-red-500'
    },
    {
      id: 2,
      name: 'COCKTAIL DISCOVERY JAR',
      price: 99.95,
      originalPrice: 149.95,
      discount: 'Save 33%',
      image: '/retro-cocktails-b12b00d.jpg',
      color: 'from-gray-400 to-gray-600'
    },
    {
      id: 3,
      name: 'GIN PACK - COCKTAIL BOMBS',
      price: 39.95,
      image: '/retro-cocktails-b12b00d.jpg',
      color: 'from-pink-500 to-purple-500'
    },
    {
      id: 4,
      name: 'RUM PACK - COCKTAIL BOMBS',
      price: 39.95,
      image: '/Tequila-sunrise-fb8b3ab.jpg',
      color: 'from-green-500 to-blue-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Features Bar */}
        <div className="flex flex-wrap justify-center items-center gap-8 mb-16 text-gray-600">
          {features.map((feature, index) => (
            <React.Fragment key={index}>
              <span className="font-medium">{feature}</span>
              {index < features.length - 1 && (
                <div className="hidden sm:block w-1 h-1 bg-gray-300 rounded-full"></div>
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Section Header */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900">NEW ARRIVALS</h2>
          <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 transition-colors duration-200 group">
            <span className="font-semibold">Shop NEW</span>
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {newProducts.map((product) => (
            <div key={product.id} className="group">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden transform hover:scale-105 transition-all duration-300 hover:shadow-2xl">
                {product.discount && (
                  <div className="absolute top-3 left-3 z-10 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {product.discount}
                  </div>
                )}
                
                <div className={`h-64 bg-gradient-to-br ${product.color} p-6`}>
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover rounded-xl shadow-lg"
                  />
                </div>
                
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 text-sm mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center space-x-2">
                    <span className="text-lg font-bold text-gray-900">${product.price}</span>
                    {product.originalPrice && (
                      <span className="text-sm text-gray-500 line-through">
                        ${product.originalPrice}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Unlock Banner */}
        <div className="bg-gradient-to-r from-blue-400 via-blue-500 to-blue-600 rounded-3xl p-12 text-center text-white relative overflow-hidden">
          <div className="absolute inset-0 bg-black/10"></div>
          <div className="relative z-10">
            <h3 className="text-5xl font-bold mb-4">
              UNLOCK<br />
              UNLIMITED<br />
              DRINKS
            </h3>
            <p className="text-2xl mb-8 opacity-90">IN 3 SIMPLE STEPS</p>
            <div className="flex justify-center space-x-2">
              <div className="w-3 h-3 bg-white rounded-full"></div>
              <div className="w-3 h-3 bg-white/50 rounded-full"></div>
              <div className="w-3 h-3 bg-white/30 rounded-full"></div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-8 right-12 w-24 h-24 bg-white/10 rounded-full"></div>
          <div className="absolute bottom-8 left-12 w-16 h-16 bg-white/20 rounded-full"></div>
          <div className="absolute top-1/2 right-1/4 w-8 h-8 bg-pink-300 rounded-full animate-bounce"></div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivalsSection;