import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TrustBar from './components/TrustBar';
import Story from './components/Story';
import Problem from './components/Problem';
import Solution from './components/Solution';
import ProductReveal from './components/ProductReveal';
import Features from './components/Features';
import Bonuses from './components/Bonuses';
import Guarantee from './components/Guarantee';
import Recap from './components/Recap';
import Pricing from './components/Pricing';
import SignOff from './components/SignOff';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import SalesNotification from './components/SalesNotification';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col w-full overflow-x-hidden relative">
      <Header />
      <Hero />
      <TrustBar />
      <Story />
      <Problem />
      <Solution />
      <ProductReveal />
      <Features />
      <Bonuses />
      <Guarantee />
      <Recap />
      <Pricing />
      <SignOff />
      <FAQ />
      <Footer />
      
      {/* Floating Elements */}
      <SalesNotification />
    </div>
  );
};

export default App;