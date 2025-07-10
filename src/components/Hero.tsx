import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Truck, Leaf } from 'lucide-react';

const Hero: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const slides = [
    {
      title: "BioInka Care",
      subtitle: "Cuidado y Bienestar de Su Salud - Productos 100% Naturales",
      image: "https://images.pexels.com/photos/6264463/pexels-photo-6264463.jpeg",
      cta: "Descubre Nuestros Productos",
      link: "#productos"
    },
    {
      title: "Suplementos Naturales Premium",
      subtitle: "De la naturaleza peruana para tu bienestar integral",
      image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1",
      cta: "Ver Packs Especiales",
      link: "#packs"
    },
    {
      title: "Entrega Rápida y Segura",
      subtitle: "Recibe tus productos naturales donde estés",
      image: "https://images.pexels.com/photos/6508552/pexels-photo-6508552.jpeg",
      cta: "Ver más",
      link: "#nosotros"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section id="inicio" className="relative h-screen overflow-hidden">
      {/* Background pattern removed */}
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === currentSlide ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ 
              backgroundImage: `url(${slide.image})`,
              transform: `translateY(${scrollY * 0.3}px)`,
              backgroundAttachment: 'fixed'
            }}
          >
            {/* Neutral overlay for better contrast */}
            <div className="absolute inset-0 bg-black/30" />
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          {/* Logo Icon */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-6">
                <Leaf className="w-16 h-16 text-green-300" />
              </div>
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 animate-fade-in drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)]">
            {slides[currentSlide].title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 animate-fade-in-delay drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            {slides[currentSlide].subtitle}
          </p>
          <a href={slides[currentSlide].link}>
            <button className="bg-gradient-to-r from-brand to-brand-light hover:from-brand-light hover:to-brand text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 animate-fade-in-delay-2 shadow-lg hover:shadow-xl">
              {slides[currentSlide].cta}
            </button>
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
      >
        <ChevronLeft className="w-6 h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-3 transition-all duration-300"
      >
        <ChevronRight className="w-6 h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
            }`}
          />
        ))}
      </div>

      {/* Delivery Banner */}
      <div className="absolute bottom-0 left-0 right-0 bg-brand-light text-white py-4 px-4 z-20">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6">
          <div className="flex items-center space-x-2">
            <ShoppingCart className="w-5 h-5" />
            <span className="font-semibold">Compra Online</span>
          </div>
          <div className="flex items-center space-x-2">
            <Truck className="w-5 h-5" />
            <span className="font-semibold">Entrega Rápida</span>
          </div>
        </div>
      </div>

      {/* Wave SVG */}
      <div className="absolute bottom-0 left-0 right-0 z-15">
        <svg viewBox="0 0 1440 120" className="w-full h-auto">
          <path
            d="M0,96L1440,32L1440,120L0,120Z"
            fill="white"
            className="animate-wave"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;