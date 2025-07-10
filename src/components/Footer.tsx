import React from 'react';
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import logoImg from './public/logo.jpeg';

const Footer: React.FC = () => {
  return (
    <footer id="contacto" className="bg-brand text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <img src={logoImg} alt="BioInka Care logo" className="w-40 h-auto object-contain" />
            <p className="text-gray-400 leading-relaxed">
              Tu salud es nuestra prioridad. Productos 100% naturales para una vida más saludable.
            </p>
            <div className="flex space-x-4">
              <Facebook className="w-6 h-6 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
              <Instagram className="w-6 h-6 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
              <Twitter className="w-6 h-6 text-gray-400 hover:text-green-400 cursor-pointer transition-colors" />
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {['Inicio', 'Nosotros', 'Productos', 'Servicios', 'Contacto'].map((link, index) => (
                <li key={index}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Productos</h4>
            <ul className="space-y-2">
              {['Suplementos', 'Packs Saludables', 'Antioxidantes', 'Vitaminas', 'Minerales'].map((product, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-400 hover:text-white transition-colors">
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-green-400">Contacto</h4>
            <div className="space-y-3">
              <div className="flex items-center">
                <Phone className="w-5 h-5 text-green-400 mr-3" />
                <span className="text-gray-400">+51 999 888 777</span>
              </div>
              <div className="flex items-center">
                <Mail className="w-5 h-5 text-green-400 mr-3" />
                <span className="text-gray-400">info@bioinkacare.com.pe</span>
              </div>
              <div className="flex items-center">
                <MapPin className="w-5 h-5 text-green-400 mr-3" />
                <span className="text-gray-400">Lima, Perú</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 mb-4 md:mb-0">
              © 2025 BioInka Care S.A.C. Todos los derechos reservados.
            </p>
            <div className="flex items-center text-gray-400">
              <span>Diseñado con</span>
              <Heart className="w-4 h-4 text-red-500 mx-1" />
              <span>por el equipo de BioInka Care</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;