import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Packs from './components/Packs';
import Science from './components/Science';
import Preloader from './components/Preloader';
import About from './components/About';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Preloader />
      <Header />
      <Hero />
      <Products />
      <Packs />
      <About />
      <Science />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;