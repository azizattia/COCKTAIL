import React from 'react';
import { Instagram, Send, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      {/* Media Mentions */}
      <div className="bg-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-600 mb-8 text-lg">We were popular on...</p>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60">
            <div className="text-2xl font-bold text-gray-800">BBC DRAGONS' DEN</div>
            <div className="text-2xl font-bold text-gray-800">THE VIEW</div>
            <div className="text-2xl font-bold text-gray-800">BT BREAKFAST TELEVISION</div>
            <div className="text-2xl font-bold text-gray-800">CTV</div>
            <div className="text-2xl font-bold text-gray-800">SALUT BONJOUR</div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Company Info */}
            <div>
              <h3 className="text-lg font-bold mb-4">#1 original fizzing cocktail bomb with glitter!</h3>
              <div className="flex space-x-4 mb-6">
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <Instagram size={20} />
                </a>
                <a href="#" className="text-gray-400 hover:text-white transition-colors duration-200">
                  <Send size={20} />
                </a>
              </div>
            </div>

            {/* Resources */}
            <div>
              <h4 className="font-semibold mb-6">Resources</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Shipping & Returns</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Sitemap</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">Wholesale</a></li>
              </ul>
            </div>

            {/* Products */}
            <div>
              <h4 className="font-semibold mb-6">Our products</h4>
              <ul className="space-y-3 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors duration-200">BEST SELLERS</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">NEW</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">FLAVOURS</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">ALCOHOL TYPE</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">CONTACT US</a></li>
                <li><a href="#" className="hover:text-white transition-colors duration-200">FLAVOR MENU</a></li>
              </ul>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="font-semibold mb-6">Don't miss out on the fun!</h4>
              <p className="text-gray-400 mb-6">Sign up for exclusive deals, sales and exciting news!</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email"
                  className="flex-1 px-4 py-3 bg-gray-800 text-white rounded-l-lg focus:outline-none focus:ring-2 focus:ring-pink-500"
                />
                <button className="px-6 py-3 bg-pink-500 hover:bg-pink-600 transition-colors duration-200 rounded-r-lg">
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <div>© 2024 Cocktail Bomb Shop. All rights reserved.</div>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors duration-200">Privacy</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Terms</a>
              <a href="#" className="hover:text-white transition-colors duration-200">Cookies</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;