import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import CostEstimator from './components/CostEstimator';
import CostFactorsSection from './components/CostFactorsSection';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <CostEstimator />
        <CostFactorsSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;