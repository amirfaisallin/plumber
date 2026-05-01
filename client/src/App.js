import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import QuoteCalculator from './components/QuoteCalculator';
import { Reviews, ServiceArea, Footer, StickyCall } from './components/Reviews';

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <QuoteCalculator />
      <Reviews />
      <ServiceArea />
      <Footer />
      <StickyCall />
    </>
  );
}

export default App;
