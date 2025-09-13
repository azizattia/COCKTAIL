import React, { useState, useEffect } from 'react';
import { Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'BEST SELLERS', href: '#bestsellers' },
    { label: 'NEW', href: '#new' },
    { label: 'FLAVOURS', href: '#flavours', hasDropdown: true },
    { label: 'ALCOHOL TYPE', href: '#alcohol', hasDropdown: true },
    { label: 'CONTACT US', href: '#contact' },
    { label: 'FLAVOR MENU', href: '#menu' }
  ];

  return (
    <>
      {/* Promotional Banner */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 text-white text-center py-2 text-sm font-medium overflow-hidden">
        <div className="animate-pulse">
          🇨🇦 PROUDLY MADE IN CANADA | FREE SHIPPING ON ORDERS $99+ 🚚 ✨
        </div>
      </div>
      
      {/* Main Header */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-lg shadow-2xl' : 'bg-black'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Search Icon */}
            <button className="text-white hover:text-pink-400 transition-colors duration-200 p-2 rounded-full hover:bg-white/10">
              <Search size={20} />
            </button>
            
            {/* Logo */}
            <div className="flex-1 flex justify-center">
              <h1 className="text-white text-xl font-bold tracking-wider hover:text-pink-400 transition-colors duration-200 cursor-pointer">
                COCKTAIL BOMB SHOP
              </h1>
            </div>
            
            {/* Cart */}
            <button className="text-white hover:text-pink-400 transition-colors duration-200 p-2 rounded-full hover:bg-white/10 relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-pink-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                0
              </span>
            </button>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden text-white hover:text-pink-400 transition-colors duration-200 p-2 ml-2"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex justify-center space-x-8 pb-4">
            {navItems.map((item, index) => (
              <div key={index} className="relative group">
                <a
                  href={item.href}
                  className="text-white hover:text-pink-400 transition-colors duration-200 text-sm font-medium flex items-center space-x-1 py-2"
                >
                  <span>{item.label}</span>
                  {item.hasDropdown && <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-200" />}
                </a>
                {item.hasDropdown && (
                  <div className="absolute top-full left-0 bg-white shadow-xl rounded-lg p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0 min-w-48">
                    <div className="space-y-2">
                      <a href="#" className="block text-gray-700 hover:text-pink-600 transition-colors duration-200 py-1">Tropical Flavors</a>
                      <a href="#" className="block text-gray-700 hover:text-pink-600 transition-colors duration-200 py-1">Classic Cocktails</a>
                      <a href="#" className="block text-gray-700 hover:text-pink-600 transition-colors duration-200 py-1">Seasonal Specials</a>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
        
        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-lg border-t border-white/10">
            <nav className="px-4 py-6 space-y-4">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={item.href}
                  className="block text-white hover:text-pink-400 transition-colors duration-200 text-sm font-medium py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
};

export default Header;