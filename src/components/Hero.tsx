import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, Truck, Leaf } from 'lucide-react';

// Import images
import frutasImg from './public/frutas.png';
import amazoniaImg from './public/amazonia.jpg';
import cosechaImg from './public/cosecha.jpg';
import antioxidanteImg from './public/antioxidante.jpg';
import antioxidante1Img from './public/antioxidante1.jpg';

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
      image: frutasImg,
      cta: "Descubre Nuestros Productos",
      link: "#productos"
    },
    {
      title: "Suplementos Naturales Premium",
      subtitle: "De la naturaleza peruana para tu bienestar integral",
      image: amazoniaImg,
      cta: "Ver Packs Especiales",
      link: "#packs"
    },
    {
      title: "Antioxidantes Naturales",
      subtitle: "Protege tu cuerpo con el poder de la naturaleza",
      image: antioxidanteImg,
      cta: "Conoce los Beneficios",
      link: "#productos"
    },
    {
      title: "Poder Antioxidante Premium",
      subtitle: "Fórmulas concentradas para una vida más saludable",
      image: antioxidante1Img,
      cta: "Ver Productos",
      link: "#productos"
    },
    {
      title: "Entrega Rápida y Segura",
      subtitle: "Recibe tus productos naturales donde estés",
      image: cosechaImg,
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
    <section id="inicio" className="relative h-screen min-h-[600px] overflow-hidden pt-20">
      {/* Background Images */}
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
        >
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url(${slide.image})`,
              transform: `translateY(${scrollY * 0.3}px)`,
              backgroundAttachment: window.innerWidth > 768 ? 'fixed' : 'scroll'
            }}
          >
            {/* Neutral overlay for better contrast */}
            <div className="absolute inset-0 bg-black/40" />
          </div>
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 flex items-center justify-center h-full px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white max-w-5xl mx-auto w-full">
          {/* Logo Icon */}
          <div className="mb-6 sm:mb-8 flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-xl opacity-30 animate-pulse"></div>
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-full p-4 sm:p-6">
                <Leaf className="w-12 h-12 sm:w-16 sm:h-16 text-green-300" />
              </div>
            </div>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold mb-4 sm:mb-6 animate-fade-in drop-shadow-[0_3px_6px_rgba(0,0,0,0.6)] leading-tight">
            {slides[currentSlide].title}
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl mb-6 sm:mb-8 animate-fade-in-delay drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] leading-relaxed max-w-4xl mx-auto">
            {slides[currentSlide].subtitle}
          </p>
          <a href={slides[currentSlide].link}>
            <button className="bg-gradient-to-r from-brand to-brand-light hover:from-brand-light hover:to-brand text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold transition-all duration-300 transform hover:scale-105 animate-fade-in-delay-2 shadow-lg hover:shadow-xl w-auto inline-block">
              {slides[currentSlide].cta}
            </button>
          </a>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 touch-manipulation"
      >
        <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-20 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 sm:p-3 transition-all duration-300 touch-manipulation"
      >
        <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-20 sm:bottom-8 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 touch-manipulation ${index === currentSlide ? 'bg-white scale-125' : 'bg-white/50'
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