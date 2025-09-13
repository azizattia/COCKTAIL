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

      {/* Content - Mobile Responsive */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center min-h-screen">
          {/* Left Content */}
          <div className="space-y-6 sm:space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 sm:px-6 py-2 sm:py-3 bg-green-500 text-white rounded-full text-xs sm:text-sm font-bold shadow-lg transform hover:scale-105 transition-all duration-200">
              <div className="w-2 sm:w-3 h-2 sm:h-3 bg-white rounded-full mr-2 sm:mr-3 animate-pulse"></div>
              <span className="hidden sm:inline">OVER 1,000,000 HAPPY CUSTOMERS!</span>
              <span className="sm:hidden">1M+ HAPPY CUSTOMERS!</span>
            </div>
            
            {/* Main Headline */}
            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold text-green-600 leading-tight">
                cocktail
                <span className="text-green-400 italic"> discovery</span>
                <span className="text-green-600 block sm:inline"> jar</span>
              </h1>
              
              {/* New Jar Badge */}
              <div className="flex justify-center lg:justify-start">
                <div className="bg-green-500 text-white px-4 sm:px-6 py-2 sm:py-3 rounded-full transform -rotate-12 shadow-lg">
                  <div className="text-center font-bold">
                    <div className="text-sm sm:text-lg">new jar</div>
                    <div className="text-xs sm:text-sm">30 flavours</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-lg sm:text-xl lg:text-2xl text-gray-700 font-medium max-w-md mx-auto lg:mx-0 px-2 sm:px-0">
              A delicious, fun way of making your cocktails!
            </p>

            {/* CTA Button - Mobile Responsive */}
            <div className="flex justify-center lg:justify-start">
              <button className="bg-white text-gray-800 px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 hover:bg-gray-50">
                Shop Now
              </button>
            </div>
          </div>

          {/* Right Content - Product Images - Mobile Responsive */}
          <div className="relative flex justify-center items-center mt-8 lg:mt-0">
            {/* Main Product */}
            <div className="relative transform hover:scale-105 transition-all duration-300">
              <img
                src="/retro-cocktails-b12b00d.jpg"
                alt="Cocktail Discovery Jar"
                className="w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80 object-cover rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl"
              />
              
              {/* Floating Cocktail Glass - Hidden on small mobile */}
              <div className="hidden sm:block absolute -right-8 sm:-right-12 top-8 sm:top-12 transform hover:rotate-12 transition-all duration-300">
                <img
                  src="/Tequila-sunrise-fb8b3ab.jpg"
                  alt="Cocktail Glass"
                  className="w-24 h-32 sm:w-32 sm:h-40 object-cover rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl"
                />
              </div>
              
              {/* Floating Elements - Smaller on mobile */}
              <div className="absolute -left-4 sm:-left-8 bottom-6 sm:bottom-8 w-8 sm:w-12 lg:w-16 h-8 sm:h-12 lg:h-16 bg-pink-400 rounded-full animate-bounce shadow-lg"></div>
              <div className="absolute -top-2 sm:-top-4 left-8 sm:left-12 w-6 sm:w-8 lg:w-12 h-6 sm:h-8 lg:h-12 bg-blue-400 rounded-full animate-pulse shadow-lg"></div>
              <div className="absolute -right-2 sm:-right-4 bottom-12 sm:bottom-20 w-4 sm:w-6 lg:w-8 h-4 sm:h-6 lg:h-8 bg-green-400 rounded-full animate-ping shadow-lg"></div>
            </div>
            
            {/* Decorative Elements - Hidden on small screens */}
            <div className="hidden md:block absolute top-8 lg:top-16 -left-8 lg:-left-16 w-16 lg:w-24 h-16 lg:h-24 bg-yellow-300 rounded-full opacity-60 animate-float"></div>
            <div className="hidden md:block absolute bottom-8 lg:bottom-12 -right-12 lg:-right-20 w-12 lg:w-20 h-12 lg:h-20 bg-purple-300 rounded-full opacity-60 animate-float" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;