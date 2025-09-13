import React, { useState, useEffect, useRef } from 'react';

const ProductAnimation = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [animationStage, setAnimationStage] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;

      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      
      // Calculate progress based on section position in viewport
      // Animation starts when section enters viewport and completes when it's centered
      if (rect.bottom >= 0 && rect.top <= windowHeight) {
        // Progress from 0 when section top hits bottom of viewport
        // to 1 when section center aligns with viewport center
        const sectionCenter = rect.top + rect.height / 2;
        const viewportCenter = windowHeight / 2;
        
        // Calculate how far the section center is from viewport center
        const distanceFromCenter = viewportCenter - sectionCenter;
        const maxDistance = rect.height / 2 + viewportCenter;
        
        // Progress goes from 0 to 1 as section moves toward center, then stays at 1
        const progress = Math.max(0, Math.min(1, (distanceFromCenter + maxDistance) / (maxDistance * 2)));
        setScrollProgress(progress);
        
        // Set animation stages based on scroll progress - final stage shows much earlier
        if (progress < 0.12) {
          setAnimationStage(0); // Empty cup (LIB96)
        } else if (progress < 0.28) {
          setAnimationStage(1); // Ball appears and starts dropping
        } else if (progress < 0.42) {
          setAnimationStage(2); // Ball hits cup - magic transformation
        } else {
          setAnimationStage(3); // Final filled cup (filletcup) appears
        }
      } else if (rect.top > windowHeight) {
        // Reset when section is below viewport
        setScrollProgress(0);
        setAnimationStage(0);
      } else if (rect.bottom < 0) {
        // Keep final state when section is above viewport
        setScrollProgress(1);
        setAnimationStage(3);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial call
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate animation values based on scroll progress
  const ballY = scrollProgress > 0.12 ? Math.min(280, (scrollProgress - 0.12) * 1750) : -100;
  const ballOpacity = scrollProgress > 0.12 && scrollProgress < 0.42 ? 1 : 0;
  const ballRotation = scrollProgress > 0.12 ? (scrollProgress - 0.12) * 1200 : 0;
  
  // Magic effect values  
  const magicIntensity = scrollProgress > 0.28 && scrollProgress < 0.42 ? (scrollProgress - 0.28) * 7.14 : 0;
  const cupTransition = scrollProgress > 0.42 ? 1 : 0; // Instant full opacity transition

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 overflow-hidden"
    >
      {/* Background Elements - Responsive */}
      <div className="absolute inset-0">
        <div className="absolute top-10 sm:top-20 left-4 sm:left-20 w-16 sm:w-32 h-16 sm:h-32 bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
        <div className="absolute bottom-20 sm:bottom-40 right-4 sm:right-16 w-12 sm:w-24 h-12 sm:h-24 bg-cyan-200 rounded-full opacity-40 animate-bounce"></div>
        <div className="absolute top-1/2 left-2 sm:left-10 w-8 sm:w-16 h-8 sm:h-16 bg-blue-300 rounded-full opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 px-2">
            Experience the <span className="text-blue-600">Magic</span>
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
            Watch as our premium cocktail bomb transforms your drink into a fizzy masterpiece
          </p>
        </div>

        {/* Animation Container - Mobile Responsive */}
        <div className="relative flex justify-center items-end h-64 sm:h-80 lg:h-96">
          
          {/* Cup Container */}
          <div className="relative">
            {/* Empty Cup (LIB96) - Stages 0-2 */}
            <img
              src="/LIB96.png"
              alt="Empty Cocktail Glass"
              className="w-40 h-48 sm:w-52 sm:h-64 lg:w-64 lg:h-80 object-contain drop-shadow-xl sm:drop-shadow-2xl relative z-20 transition-all duration-700"
              style={{
                opacity: animationStage < 3 ? 1 : 0,
                transform: `scale(${1 + magicIntensity * 0.1}) rotate(${magicIntensity * 2}deg)`,
                filter: `brightness(${1 + magicIntensity * 0.5}) saturate(${1 + magicIntensity * 0.3})`,
              }}
            />
            
            {/* Filled Cup (filletcup) - Stage 3 */}
            <img
              src="/filletcup.png"
              alt="Filled Cocktail Glass"
              className="absolute top-0 left-0 w-40 h-48 sm:w-52 sm:h-64 lg:w-64 lg:h-80 object-contain drop-shadow-xl sm:drop-shadow-2xl z-20 transition-all duration-300"
              style={{
                opacity: animationStage >= 3 ? 1 : 0, // Full opacity instantly
                transform: `scale(1)`, // Same exact size as empty cup
                filter: 'brightness(1.2) saturate(1.3) contrast(1.1)', // Clear and vibrant
              }}
            />

            {/* Magic Transformation Effects */}
            {animationStage >= 2 && animationStage < 3 && (
              <>
                {/* Magic Sparkles */}
                <div className="absolute inset-0 pointer-events-none z-30">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 rounded-full animate-ping"
                      style={{
                        left: `${20 + (i % 4) * 20}%`,
                        top: `${30 + Math.floor(i / 4) * 25}%`,
                        animationDelay: `${i * 0.1}s`,
                        opacity: magicIntensity > 0 ? 1 : 0,
                        transform: `scale(${1 + magicIntensity * 0.5})`,
                      }}
                    />
                  ))}
                </div>

                {/* Magic Ring Effect */}
                <div 
                  className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-gradient-to-r from-pink-400 to-purple-400 z-25"
                  style={{
                    width: `${100 + magicIntensity * 50}px`,
                    height: `${100 + magicIntensity * 50}px`,
                    opacity: Math.max(0, 0.8 - magicIntensity * 0.4),
                    borderColor: `rgba(236, 72, 153, ${magicIntensity})`,
                    animation: 'spin 1s linear infinite',
                  }}
                />

                {/* Magic Glow */}
                <div 
                  className="absolute inset-0 bg-gradient-to-r from-pink-400 via-purple-400 to-blue-400 rounded-lg opacity-20 blur-xl z-10"
                  style={{
                    opacity: magicIntensity * 0.4,
                    transform: `scale(${1 + magicIntensity * 0.2})`,
                  }}
                />
              </>
            )}

            {/* Final Success Effect */}
            {animationStage >= 3 && (
              <>
                {/* Success Sparkles */}
                <div className="absolute inset-0 pointer-events-none z-30">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={`success-${i}`}
                      className="absolute w-1 h-1 bg-gradient-to-r from-green-300 to-blue-300 rounded-full animate-pulse"
                      style={{
                        left: `${25 + (i % 3) * 25}%`,
                        top: `${20 + Math.floor(i / 3) * 30}%`,
                        animationDelay: `${i * 0.2}s`,
                        opacity: Math.min(1, cupTransition),
                      }}
                    />
                  ))}
                </div>

                {/* Success Glow */}
                <div 
                  className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-400 rounded-lg opacity-10 blur-lg z-10"
                  style={{
                    opacity: Math.min(0.2, cupTransition * 0.2),
                  }}
                />
              </>
            )}
          </div>

          {/* Cocktail Ball - Mobile Responsive */}
          <div 
            className="absolute transition-all duration-300 ease-out z-40"
            style={{
              top: `${-80 + ballY * 0.7}px`, // Reduced distance for mobile
              left: '50%',
              transform: `translateX(-50%) rotate(${ballRotation}deg)`,
              opacity: ballOpacity,
            }}
          >
            <img
              src="/cocktailball.png"
              alt="Cocktail Ball"
              className="w-10 h-10 sm:w-12 sm:h-12 lg:w-16 lg:h-16 object-contain drop-shadow-lg sm:drop-shadow-2xl"
              style={{
                filter: 'drop-shadow(0 5px 15px rgba(0,0,0,0.3))',
                transform: `scale(${1 + magicIntensity * 0.2})`,
              }}
            />
            
            {/* Ball Trail Effect */}
            {ballOpacity > 0 && (
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full">
                {[...Array(3)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-2 h-2 bg-gradient-to-b from-pink-300 to-transparent rounded-full"
                    style={{
                      top: `${-i * 15}px`,
                      left: '50%',
                      transform: 'translateX(-50%)',
                      opacity: Math.max(0, ballOpacity - i * 0.3),
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Magic Particles During Transformation */}
          {animationStage >= 2 && (
            <div className="absolute inset-0 pointer-events-none z-35">
              {[...Array(15)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-1 h-1 rounded-full animate-ping"
                  style={{
                    left: `${40 + Math.random() * 20}%`,
                    top: `${30 + Math.random() * 40}%`,
                    backgroundColor: ['#ff6b9d', '#feca57', '#48dbfb', '#ff9ff3', '#54a0ff'][i % 5],
                    animationDelay: `${i * 0.15}s`,
                    opacity: animationStage < 3 ? magicIntensity : Math.max(0, 1 - cupTransition),
                  }}
                ></div>
              ))}
            </div>
          )}
        </div>

        {/* Progress Indicator - Mobile Responsive */}
        <div className="mt-8 sm:mt-12 lg:mt-16 flex justify-center">
          <div className="bg-white rounded-full p-2 shadow-lg">
            <div className="flex space-x-1.5 sm:space-x-2">
              {[0, 1, 2, 3].map((stage) => (
                <div
                  key={stage}
                  className={`w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full transition-all duration-300 ${
                    animationStage >= stage
                      ? 'bg-gradient-to-r from-pink-500 to-purple-500 scale-110 shadow-lg'
                      : 'bg-gray-300'
                  }`}
                ></div>
              ))}
            </div>
          </div>
        </div>

        {/* Text Overlay - Mobile Responsive */}
        <div className="mt-6 sm:mt-8 lg:mt-12 text-center px-4">
          {animationStage === 0 && (
            <p className="text-base sm:text-lg text-gray-600 animate-fade-in">
              Start with an empty glass... Scroll down to see the magic! ✨
            </p>
          )}
          {animationStage === 1 && (
            <p className="text-base sm:text-lg text-pink-600 animate-fade-in font-semibold">
              The cocktail bomb appears and starts falling... 🎯
            </p>
          )}
          {animationStage === 2 && (
            <p className="text-base sm:text-lg text-purple-600 animate-fade-in font-semibold">
              ✨ MAGICAL TRANSFORMATION HAPPENING ✨
            </p>
          )}
          {animationStage === 3 && (
            <p className="text-base sm:text-lg text-green-600 animate-fade-in font-bold">
              Perfect fizzy cocktail created! 🍹🎉
            </p>
          )}
        </div>
      </div>

      {/* Custom CSS for additional effects */}
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.5s ease-out;
        }
      `}</style>
    </section>
  );
};

export default ProductAnimation;