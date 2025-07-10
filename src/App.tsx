import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Packs from './components/Packs';
import Science from './components/Science';
import Preloader from './components/Preloader';
import About from './components/About';
import Footer from './components/Footer';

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
    </div>
  );
}

export default App;