import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import whatsappImg from './public/wss.png';

const WhatsAppFloat: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/51927938942', '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="group relative transition-all duration-300 transform hover:scale-110"
        aria-label="Contactar por WhatsApp"
      >
        <img 
          src={whatsappImg} 
          alt="WhatsApp" 
          className="w-16 h-16"
        />
        
        {/* Tooltip */}
        {isHovered && (
          <div className="absolute bottom-full right-0 mb-2 px-3 py-2 bg-gray-800 text-white text-sm rounded-lg whitespace-nowrap">
            {t.whatsapp.tooltip}
            <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
          </div>
        )}
      </button>
    </div>
  );
};

export default WhatsAppFloat;