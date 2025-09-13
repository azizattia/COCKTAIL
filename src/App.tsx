import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import TrendingSection from './components/TrendingSection';
import NewArrivalsSection from './components/NewArrivalsSection';
import ProductAnimation from './components/ProductAnimation';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <HeroSection />
      <TrendingSection />
      <NewArrivalsSection />
      <ProductAnimation />
      <Footer />
    </div>
  );
}

export default App;