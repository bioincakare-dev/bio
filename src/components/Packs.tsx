import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

// Import product images
import abutaImg from './public/abuta.png';
import chancaPiedra1Img from './public/chanca_piedra1.png';
import chancaPiedraImg from './public/chanca_piedra.png';
import hercampurriExtractoImg from './public/hercampurri_extracto.png';
import hercampurriImg from './public/hercampurri.png';
import huarnapoImg from './public/huarnapo.png';
import huarnapoMachoImg from './public/huarnapo_mcho.png';
import sangreExtractoImg from './public/sangre_extracto.png';
import sangreGrado1Img from './public/sangre_grado1.png';
import unaExtractoImg from './public/uña_.png';
import representacionImg from './public/representacion.png';
// Import frutas medicinales
import macaImg from './public/maca.png';
import aguajeImg from './public/aguaje.png';
import guanabanaImg from './public/guanabana.png';
import acaiBerryImg from './public/acai-berry.png';

interface Product {
  name: string;
  type: string;
  image: string;
  description: string;
  benefits: string[];
}

const products: Product[] = [
  {
    name: 'Abuta',
    type: 'Extracto Natural',
    image: abutaImg,
    description: 'Planta medicinal amazónica conocida por sus propiedades antiinflamatorias',
    benefits: ['Antiinflamatorio natural', 'Salud femenina', 'Propiedades antioxidantes']
  },
  {
    name: 'Chanca Piedra',
    type: 'Extracto Atomizado',
    image: chancaPiedra1Img,
    description: 'Extracto atomizado de alta concentración para cálculos renales',
    benefits: ['Elimina cálculos renales', 'Protege el hígado', 'Diurético natural']
  },
  {
    name: 'Chanca Piedra',
    type: 'Planta Natural',
    image: chancaPiedraImg,
    description: 'Planta tradicional peruana para la salud renal',
    benefits: ['Salud renal', 'Propiedades diuréticas', 'Medicina tradicional']
  },
  {
    name: 'Hercampuri',
    type: 'Extracto Atomizado',
    image: hercampurriExtractoImg,
    description: 'Extracto concentrado para control de peso y colesterol',
    benefits: ['Reduce colesterol', 'Control de peso', 'Desintoxicante']
  },
  {
    name: 'Hercampuri',
    type: 'Planta Natural',
    image: hercampurriImg,
    description: 'Planta andina tradicional para la salud metabólica',
    benefits: ['Metabolismo saludable', 'Digestión', 'Purificador natural']
  },
  {
    name: 'Huarnapo',
    type: 'Extracto Atomizado',
    image: huarnapoImg,
    description: 'Extracto concentrado para vitalidad y energía',
    benefits: ['Aumenta energía', 'Vitalidad masculina', 'Fortalece el organismo']
  },
  {
    name: 'Huarnapo Macho',
    type: 'Planta Natural',
    image: huarnapoMachoImg,
    description: 'Planta amazónica tradicional para la vitalidad',
    benefits: ['Energía natural', 'Salud masculina', 'Adaptógeno natural']
  },
  {
    name: 'Sangre de Grado',
    type: 'Extracto Atomizado',
    image: sangreExtractoImg,
    description: 'Extracto concentrado con propiedades cicatrizantes',
    benefits: ['Cicatrización rápida', 'Antiinflamatorio', 'Protector gástrico']
  },
  {
    name: 'Sangre de Grado',
    type: 'Planta Natural',
    image: sangreGrado1Img,
    description: 'Resina natural amazónica con múltiples beneficios',
    benefits: ['Medicina tradicional', 'Propiedades curativas', 'Antioxidante natural']
  },
  {
    name: 'Uña de Gato',
    type: 'Extracto Atomizado',
    image: unaExtractoImg,
    description: 'Extracto concentrado del poderoso inmunomodulador amazónico',
    benefits: ['Fortalece inmunidad', 'Antiinflamatorio', 'Antioxidante potente']
  },
  {
    name: 'Maca',
    type: 'Superalimento Andino',
    image: macaImg,
    description: 'Raíz andina conocida como el "ginseng peruano" por sus propiedades energizantes',
    benefits: ['Aumenta energía', 'Mejora fertilidad', 'Equilibrio hormonal', 'Resistencia física']
  },
  {
    name: 'Aguaje',
    type: 'Fruta Amazónica',
    image: aguajeImg,
    description: 'Fruta amazónica rica en fitoestrógenos, ideal para la salud femenina',
    benefits: ['Salud hormonal femenina', 'Rico en vitamina A', 'Antioxidante natural', 'Belleza natural']
  },
  {
    name: 'Guanábana',
    type: 'Fruta Medicinal',
    image: guanabanaImg,
    description: 'Fruta tropical con potentes propiedades antioxidantes y anticancerígenas',
    benefits: ['Propiedades anticancerígenas', 'Fortalece inmunidad', 'Antioxidante potente', 'Digestivo natural']
  },
  {
    name: 'Açaí Berry',
    type: 'Superfruit Amazónico',
    image: acaiBerryImg,
    description: 'Pequeña baya amazónica considerada uno de los antioxidantes más potentes del mundo',
    benefits: ['Antioxidante supremo', 'Energía natural', 'Salud cardiovascular', 'Anti-envejecimiento']
  }
];

const Packs: React.FC = () => {
  const [selected, setSelected] = useState<Product | null>(null);

  const closeModal = () => setSelected(null);

  return (
    <section id="packs" className="py-24 bg-gradient-to-br from-emerald-50 via-green-50 to-white relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-green-100 rounded-full blur-3xl opacity-20" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-100 rounded-full blur-3xl opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-700 to-emerald-600 text-transparent bg-clip-text drop-shadow-lg">
          Packs Saludables
        </h2>
        <p className="text-lg text-center max-w-3xl mx-auto mb-16 text-gray-600">
          Descubre combinaciones pensadas para potenciar tu salud de manera integral.
        </p>

        <div className="overflow-x-auto pb-6">
          <div className="flex space-x-6 snap-x snap-mandatory px-1">
            {products.map((product, idx) => (
              <div
                key={`${product.name}-${product.type}`}
                onClick={() => setSelected(product)}
                className="group w-80 flex-shrink-0 snap-center bg-white rounded-3xl shadow-xl overflow-hidden relative transform hover:scale-105 transition-all duration-500 cursor-pointer hover:shadow-2xl"
              >
                <div className="h-64 overflow-hidden bg-gray-50 flex items-center justify-center">
                  <img 
                    src={product.image} 
                    alt={`${product.name} - ${product.type}`}
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500 p-4"
                  />
                </div>
                
                <div className="p-6">
                  <div className="flex items-center mb-3">
                    <div className="w-8 h-8 flex items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 mr-3">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
                      {product.type}
                    </span>
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {product.name}
                  </h3>
                  
                  <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                    {product.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-1">
                    {product.benefits.slice(0, 2).map((benefit, i) => (
                      <span key={i} className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                        {benefit}
                      </span>
                    ))}
                    {product.benefits.length > 2 && (
                      <span className="text-xs text-gray-500">+{product.benefits.length - 2} más</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Botón para ver información completa - AQUÍ ES DONDE VA */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-emerald-600 to-green-700 rounded-3xl p-8 text-white">
            <h3 className="text-3xl font-bold mb-4">
              ¿Quieres conocer todos nuestros productos por categorías de salud?
            </h3>
            <p className="text-lg mb-6 opacity-90">
              Descubre nuestra guía completa con productos naturales organizados por dolencias y beneficios específicos
            </p>
            <Link 
              to="/packs-detalle"
              className="inline-block bg-white text-emerald-700 px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Ver Guía Completa de Productos 🌿
            </Link>
          </div>
        </div>

        {/* Sección de Explicación de Plantas */}
        <div className="mt-24 bg-white rounded-3xl shadow-2xl overflow-hidden">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2">
              <img 
                src={representacionImg} 
                alt="Representación de plantas medicinales peruanas"
                className="w-full h-full object-cover min-h-[400px]"
              />
            </div>
            
            <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 flex items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 mr-4">
                  <Sparkles className="w-6 h-6" />
                </div>
                <h3 className="text-3xl font-bold text-gray-800">
                  Plantas Medicinales del Perú
                </h3>
              </div>
              
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Nuestros productos provienen de la rica biodiversidad amazónica y andina del Perú, 
                donde cada planta ha sido utilizada durante siglos por las comunidades ancestrales 
                para el cuidado de la salud.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Extractos Atomizados</h4>
                    <p className="text-gray-600 text-sm">Concentrados de alta potencia obtenidos mediante tecnología avanzada que preserva los principios activos.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Plantas Naturales</h4>
                    <p className="text-gray-600 text-sm">Productos en su forma tradicional, manteniendo la integridad de la planta completa.</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full mr-4 mt-2 flex-shrink-0"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800 mb-1">Medicina Ancestral</h4>
                    <p className="text-gray-600 text-sm">Conocimiento milenario respaldado por investigación científica moderna.</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-emerald-50 rounded-2xl">
                <p className="text-emerald-800 text-sm font-medium">
                  💡 <strong>¿Sabías que?</strong> El Perú alberga más del 60% de la Amazonía y cuenta con 
                  más de 3,000 especies de plantas medicinales documentadas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4" onClick={closeModal}>
            <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 text-2xl" onClick={closeModal}>✕</button>
              
              <div className="flex flex-col md:flex-row gap-6">
                <div className="md:w-1/2">
                  <img 
                    src={selected.image} 
                    alt={`${selected.name} - ${selected.type}`}
                    className="w-full h-64 object-cover rounded-2xl"
                  />
                </div>
                
                <div className="md:w-1/2">
                  <div className="flex items-center mb-4">
                    <Sparkles className="w-6 h-6 mr-2 text-emerald-600" />
                    <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                      {selected.type}
                    </span>
                  </div>
                  
                  <h3 className="text-3xl font-bold mb-4 text-gray-800">
                    {selected.name}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {selected.description}
                  </p>
                  
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-3">Beneficios:</h4>
                    <ul className="space-y-2">
                      {selected.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center text-gray-700">
                          <div className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Packs;