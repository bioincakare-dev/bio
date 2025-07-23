import React from 'react';
import { ArrowLeft, Leaf, Heart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const PacksDetalle: React.FC = () => {
  const { t } = useLanguage();
  
  const iconMap = [
    <Shield className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Leaf className="w-6 h-6" />,
    <Shield className="w-6 h-6" />,
    <Zap className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Heart className="w-6 h-6" />,
    <Heart className="w-6 h-6" />
  ];

  const colorMap = [
    "from-purple-500 to-purple-700",
    "from-red-500 to-red-700",
    "from-blue-500 to-blue-700",
    "from-orange-500 to-orange-700",
    "from-green-500 to-green-700",
    "from-red-500 to-pink-600",
    "from-indigo-500 to-indigo-700",
    "from-yellow-500 to-yellow-700",
    "from-purple-500 to-purple-700",
    "from-gray-600 to-gray-800",
    "from-teal-500 to-teal-700",
    "from-pink-500 to-pink-700",
    "from-indigo-500 to-purple-600",
    "from-orange-500 to-red-600",
    "from-blue-500 to-cyan-600",
    "from-green-500 to-emerald-600",
    "from-amber-500 to-orange-600",
    "from-blue-600 to-indigo-700",
    "from-pink-500 to-rose-600",
    "from-green-500 to-teal-600",
    "from-purple-500 to-indigo-600",
    "from-cyan-500 to-blue-600",
    "from-yellow-600 to-orange-600",
    "from-red-600 to-pink-700",
    "from-red-500 to-red-700",
    "from-pink-500 to-purple-600",
    "from-amber-500 to-yellow-600"
  ];

  const categorias = t.packsDetalle.categories.map((category, index) => ({
    titulo: category.title,
    descripcion: category.description,
    productos: category.products,
    icono: iconMap[index],
    color: colorMap[index]
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-green-50 to-white pt-20">
      <div className="container mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <Link 
            to="/#packs" 
            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 mb-6 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            {t.packsDetalle.backButton}
          </Link>
          
          <h1 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-700 to-emerald-600 text-transparent bg-clip-text">
            {t.packsDetalle.title}
          </h1>
          
          <p className="text-lg text-center max-w-4xl mx-auto text-gray-600">
            {t.packsDetalle.subtitle}
          </p>
        </div>

        {/* Categorías */}
        <div className="grid gap-8 md:gap-12">
          {categorias.map((categoria, index) => (
            <div key={index} className="bg-white rounded-3xl shadow-xl overflow-hidden">
              <div className={`bg-gradient-to-r ${categoria.color} p-6`}>
                <div className="flex items-center text-white">
                  {categoria.icono}
                  <h2 className="text-2xl font-bold ml-3">{categoria.titulo}</h2>
                </div>
              </div>
              
              <div className="p-8">
                {categoria.descripcion && (
                  <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                    {categoria.descripcion}
                  </p>
                )}
                
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                  {categoria.productos.map((producto, idx) => (
                    <div 
                      key={idx}
                      className="bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl p-4 text-center hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <Leaf className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-sm font-semibold text-gray-800">{producto}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer de la página */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">
              {t.packsDetalle.footerTitle}
            </h3>
            <p className="text-gray-600 mb-6">
              {t.packsDetalle.footerSubtitle}
            </p>
            <Link 
              to="/#contacto"
              className="inline-block bg-gradient-to-r from-emerald-600 to-green-700 text-white px-8 py-3 rounded-full font-semibold hover:from-emerald-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105"
            >
              {t.packsDetalle.contactButton}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacksDetalle;