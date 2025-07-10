import React, { useState } from 'react';
import {
  Activity,
  Heart,
  Droplet,
  Bone,
  Eye,
  Shield,
  Brain,
  BarChart2,
  Zap,
  Cloud,
  Star,
  Thermometer,
  Wind,
  Smile
} from 'lucide-react';

// Mapping of categories to icon components
const categories = [
  { title: 'Alteraciones Nerviosas', icon: Activity },
  { title: 'Circulación Venosa', icon: Droplet },
  { title: 'Problemas Articulares', icon: Bone },
  { title: 'Problemas Digestivos', icon: Thermometer },
  { title: 'Tránsito Intestinal', icon: Wind },
  { title: 'Salud de la Vista', icon: Eye },
  { title: 'Retención de Líquidos', icon: Droplet },
  { title: 'Depuración Hepática', icon: Shield },
  { title: 'Piel y Belleza', icon: Star },
  { title: 'Sistema Inmunológico', icon: Shield },
  { title: 'Multivitamínico / Memoria', icon: Brain },
  { title: 'Niveles de Azúcar', icon: BarChart2 },
  { title: 'Reconstituyente / Vigorizante', icon: Zap },
  { title: 'Resfriados Respiratorios', icon: Cloud },
  { title: 'Afecciones de Próstata', icon: Heart },
  { title: 'Circulación Corazón / Colesterol', icon: Heart },
  { title: 'Alergias Respiratorias', icon: Wind },
  { title: 'Higiene Ocular', icon: Eye },
  { title: 'Control de Peso', icon: Activity },
  { title: 'Desarrollo Infantil', icon: Smile }
];

const Products: React.FC = () => {
  const [showAll, setShowAll] = useState(false);
  const visibleCategories = showAll ? categories : categories.slice(0, 8);
  return (
    <section id="productos" className="py-24 bg-gradient-to-b from-white to-emerald-50/50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-16 -left-16 w-72 h-72 bg-emerald-100 rounded-full blur-3xl opacity-30" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-30" />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-emerald-600 to-green-700 text-transparent bg-clip-text drop-shadow-lg">
          Productos Naturales
        </h2>
        <p className="text-center max-w-4xl mx-auto mb-16 text-gray-600 text-lg">
          A grandes males, grandes y naturales remedios. Explora nuestras soluciones para tu salud, basadas en la sabiduría ancestral de las plantas peruanas.
        </p>

        {/* Mobile horizontal scroll */}
        <div className="sm:hidden overflow-x-auto pb-4 pl-4 -mr-4">
          <div className="flex space-x-4 pr-4 snap-x snap-mandatory">
            {categories.map(({ title, icon: Icon }) => (
              <div
                key={title}
                className="flex-shrink-0 w-40 h-28 snap-center bg-white rounded-2xl shadow-md flex flex-col items-center justify-center space-y-1"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand to-brand-light flex items-center justify-center text-white">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-[13px] text-center text-gray-700 px-2 leading-tight line-clamp-2">
                  {title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-10">
          {visibleCategories.map(({ title, icon: Icon }) => (
            <div
              key={title}
              className="group bg-white rounded-3xl shadow-xl p-8 flex items-start space-x-4 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
            >
              <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white shadow-lg group-hover:rotate-6 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-lg text-gray-800 group-hover:text-emerald-700 leading-snug">
                {title}
              </h3>
            </div>
          ))}
          {!showAll && (
            <div className="col-span-2 sm:col-span-2 text-center mt-4">
              <button onClick={() => setShowAll(true)} className="text-brand font-semibold underline">Ver más categorías...</button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Products; 