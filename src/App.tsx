import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Products from './components/Products';
import Packs from './components/Packs';
import Science from './components/Science';
import Preloader from './components/Preloader';
import About from './components/About';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import Dolencias from './components/Dolencias';
import PacksDetalle from './components/PacksDetalle';
import ScrollToTop from './components/ScrollToTop';

// Home Page Component
const HomePage = () => (
  <>
    <Preloader />
    <Hero />
    <Products />
    <Packs />
    <About />
    <Science />
  </>
);

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/dolencias" element={<Dolencias />} />
            <Route path="/packs-detalle" element={<PacksDetalle />} />
          </Routes>
          <Footer />
          <WhatsAppFloat />
        </div>
      </Router>
    </LanguageProvider>
  );
}

export default App;