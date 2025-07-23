import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { Globe } from 'lucide-react';

// Importar imágenes de banderas
import ukFlag from './public/ul.png';
import spainFlag from './public/españa.png';

const LanguageSelector: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex items-center">
      {language === 'es' ? (
        <button
          onClick={() => setLanguage('en')}
          className="group flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/20 hover:border-white/40 transition-all duration-300 shadow-lg hover:shadow-xl"
          aria-label="Switch to English"
        >
          <div className="w-6 h-4 rounded overflow-hidden shadow-sm">
            <img
              src={ukFlag}
              alt="English"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white text-sm font-medium opacity-80 group-hover:opacity-100"> EN</span>
        </button>
      ) : (
        <button
          onClick={() => setLanguage('es')}
          className="group flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/90 backdrop-blur-sm border border-gray-200 hover:bg-white hover:border-gray-300 transition-all duration-300 shadow-lg hover:shadow-xl"
          aria-label="Cambiar a Español"
        >
          <div className="w-6 h-4 rounded overflow-hidden shadow-sm">
            <img
              src={spainFlag}
              alt="Español"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-gray-700 text-sm font-medium group-hover:text-gray-900">ES</span>
        </button>
      )}
    </div>
  );
};

export default LanguageSelector;