import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-pink-300 via-purple-300 to-blue-300">
          {/* Wave Patterns */}
          <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 1200 800" preserveAspectRatio="none">
            <path
              d="M0,200 C300,100 600,300 1200,150 L1200,0 L0,0 Z"
              fill="rgba(255,255,255,0.1)"
              className="animate-pulse"
            />
            <path
              d="M0,400 C400,300 800,500 1200,350 L1200,0 L0,0 Z"
              fill="rgba(255,255,255,0.05)"
              className="animate-pulse"
              style={{ animationDelay: '1s' }}
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-6 py-3 bg-green-500 text-white rounded-full text-sm font-bold shadow-lg transform hover:scale-105 transition-all duration-200">
              <div className="w-3 h-3 bg-white rounded-full mr-3 animate-pulse"></div>
              OVER 1,000,000 HAPPY CUSTOMERS!
            </div>
            
            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-green-600 leading-tight">
                cocktail
                <span className="text-green-400 italic"> discovery</span>
                <span className="text-green-600"> jar</span>
              </h1>
              
              {/* New Jar Badge */}
              <div className="inline-block">
                <div className="bg-green-500 text-white px-6 py-3 rounded-full transform -rotate-12 shadow-lg">
                  <div className="text-center font-bold">
                    <div className="text-lg">new jar</div>
                    <div className="text-sm">30 flavours</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-2xl text-gray-700 font-medium max-w-md">
              A delicious, fun way of making your cocktails!
            </p>

            {/* CTA Button */}
            <button className="bg-white text-gray-800 px-8 py-4 rounded-full text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:bg-gray-50">
              Shop Now
            </button>
          </div>

          {/* Right Content - Product Images */}
          <div className="relative flex justify-center items-center">
            {/* Main Product */}
            <div className="relative transform hover:scale-105 transition-all duration-300">
              <img
                src="/retro-cocktails-b12b00d.jpg"
                alt="Cocktail Discovery Jar"
                className="w-80 h-80 object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Cocktail Glass */}
              <div className="absolute -right-12 top-12 transform hover:rotate-12 transition-all duration-300">
                <img
                  src="/Tequila-sunrise-fb8b3ab.jpg"
                  alt="Cocktail Glass"
                  className="w-32 h-40 object-cover rounded-2xl shadow-xl"
                />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -left-8 bottom-8 w-16 h-16 bg-pink-400 rounded-full animate-bounce shadow-lg"></div>
              <div className="absolute -top-4 left-12 w-12 h-12 bg-blue-400 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute -right-4 bottom-20 w-8 h-8 bg-green-400 rounded-full animate-ping shadow-lg"></div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-16 -left-16 w-24 h-24 bg-yellow-300 rounded-full opacity-60 animate-float"></div>
            <div className="absolute bottom-12 -right-20 w-20 h-20 bg-purple-300 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;