import React from 'react';
import { ArrowLeft, Leaf, Heart, Shield, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const PacksDetalle: React.FC = () => {
  const categorias = [
    {
      titulo: "Antioxidantes",
      productos: ["Acai Berry", "Algarrobo", "Cacao", "Cúrcuma", "Te verde"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-purple-500 to-purple-700"
    },
    {
      titulo: "Antiinflamatorios",
      productos: ["Uña de gato", "Acai Berry", "Cúrcuma"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-red-500 to-red-700"
    },
    {
      titulo: "Diuréticos - Aparato urinario",
      descripcion: "Hoy en día son miles las personas van sumando a estos problemas diuréticos, en la mayoría de los casos es por el desorden alimenticio es por eso que en esta categoría les presentemos productos naturales con los que usted puede tratar y prevenir:",
      productos: ["Arandano", "Caigua", "Acai Berry", "Riñosan", "Cola de caballo", "Piña", "Apio", "Alcachofa"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-blue-500 to-blue-700"
    },
    {
      titulo: "Dolores musculares",
      productos: ["Uña de gato", "Chuchuasi", "Cúrcuma", "Hercampuri"],
      icono: <Zap className="w-6 h-6" />,
      color: "from-orange-500 to-orange-700"
    },
    {
      titulo: "Diabéticos",
      productos: ["Sacha inchi", "Stevia", "Yacon", "Acai Berry", "Canela", "Pasuchaca"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-green-500 to-green-700"
    },
    {
      titulo: "Hipertensos",
      productos: ["Maíz morado", "Sacha inchi", "Hercampuri", "Perejil"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-red-500 to-pink-600"
    },
    {
      titulo: "Colesterol",
      productos: ["Caigua", "Maíz morado", "Sach inchi", "Yacon", "Acai Berry", "Te verde"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-indigo-500 to-indigo-700"
    },
    {
      titulo: "Energías BAJAS",
      productos: ["Cerebral", "Coca", "Maca negra", "Maca", "Acai Berry", "Moringa", "Noni"],
      icono: <Zap className="w-6 h-6" />,
      color: "from-yellow-500 to-yellow-700"
    },
    {
      titulo: "Memoria",
      productos: ["Camu camu", "Cerebral", "Ajonjolí negro", "Maca negra", "Quinua negra"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-purple-500 to-purple-700"
    },
    {
      titulo: "Anticancerígeno",
      productos: ["Graviola", "Sacha inchi", "Noni", "Uña de gato", "Cúrcuma", "Moringa", "Te negro"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-gray-600 to-gray-800"
    },
    {
      titulo: "Alergias",
      productos: ["Ortiga", "Quemador de grasa", "Adelgazante", "Caigua", "Acai Berry", "Café verde", "Te verde", "Hercampuri", "Spirulina"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-teal-500 to-teal-700"
    },
    {
      titulo: "PSORIASIS",
      descripcion: "Es una enfermedad de causa desconocida que afecta las células de ciertas zonas de la piel. Esto da lugar a la formación de gruesas escamas, con enrojecimiento. A la fecha no existe ningún tratamiento que la cure completamente. La CALAGUALA, ejerce una acción beneficiosa sobre la piel en su conjunto y puede influir favorablemente en el curso de la enfermedad.",
      productos: ["Calaguala"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-pink-500 to-pink-700"
    },
    {
      titulo: "Ansiedad e insomnio",
      productos: ["Relajante", "Valeriana"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-indigo-500 to-purple-600"
    },
    {
      titulo: "Artrosis, artritis y osteoporosis",
      productos: ["Colágeno", "Cartílago de tiburón", "Ajonjolí", "Camu camu", "Maca roja"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-orange-500 to-red-600"
    },
    {
      titulo: "Cálculos renales",
      productos: ["Chanca piedra"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-blue-500 to-cyan-600"
    },
    {
      titulo: "Laxante",
      productos: ["Sen", "Ciruela", "Tamarindo"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-green-500 to-emerald-600"
    },
    {
      titulo: "Colon irritable",
      productos: ["Salvador 3", "Germen de trigo", "Salvado de trigo", "3en 1", "4 en 1", "5 en 1", "6 en 1"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-amber-500 to-orange-600"
    },
    {
      titulo: "Próstata",
      productos: ["Mashua", "Mashua negra", "Prostasan", "Maca roja"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-blue-600 to-indigo-700"
    },
    {
      titulo: "Infecciones urinarias – vaginales",
      productos: ["Femenina", "Ubus"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-pink-500 to-rose-600"
    },
    {
      titulo: "SOBRE PESO",
      descripcion: "La Espirulina es un alga con forma de espiral con clorofila y ficocianina que la hace un superalimento gracias a su variedad de elementos nutritivos. Su poder saciante la hace un complemento imprescindible para cualquier dieta para perder peso.",
      productos: ["Spirulina", "Algas marinas"],
      icono: <Zap className="w-6 h-6" />,
      color: "from-green-500 to-teal-600"
    },
    {
      titulo: "Depresión",
      productos: ["Quinua negra", "Sacha inchi", "Relajante"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-purple-500 to-indigo-600"
    },
    {
      titulo: "Aparato respiratorio",
      productos: ["Bronquiosan", "Tocosh"],
      icono: <Leaf className="w-6 h-6" />,
      color: "from-cyan-500 to-blue-600"
    },
    {
      titulo: "Hígado",
      productos: ["Carqueja", "Canchalagua", "Cúrcuma", "Hercampuri", "Higasan", "Alcachofa", "Diente de león"],
      icono: <Shield className="w-6 h-6" />,
      color: "from-yellow-600 to-orange-600"
    },
    {
      titulo: "Impotencia sexual",
      productos: ["Huanarpo macho", "Maca negra", "Algarrobo", "Chuchuasi"],
      icono: <Zap className="w-6 h-6" />,
      color: "from-red-600 to-pink-700"
    },
    {
      titulo: "Circulación",
      productos: ["Ortiga", "Hercampuri"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-red-500 to-red-700"
    },
    {
      titulo: "Menopausia",
      productos: ["Aguage", "Soya"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-pink-500 to-purple-600"
    },
    {
      titulo: "Lactancia",
      productos: ["Cacao", "Quinua", "Tocosh"],
      icono: <Heart className="w-6 h-6" />,
      color: "from-amber-500 to-yellow-600"
    }
  ];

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
            Volver a Packs Saludables
          </Link>
          
          <h1 className="text-5xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-700 to-emerald-600 text-transparent bg-clip-text">
            Guía Completa de Packs Saludables
          </h1>
          
          <p className="text-lg text-center max-w-4xl mx-auto text-gray-600">
            Descubre todos nuestros productos naturales organizados por categorías de salud. 
            Cada producto ha sido cuidadosamente seleccionado por sus propiedades medicinales tradicionales.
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
              ¿Necesitas más información?
            </h3>
            <p className="text-gray-600 mb-6">
              Nuestros productos están respaldados por siglos de medicina tradicional peruana 
              y estudios científicos modernos.
            </p>
            <Link 
              to="/#contacto"
              className="inline-block bg-gradient-to-r from-emerald-600 to-green-700 text-white px-8 py-3 rounded-full font-semibold hover:from-emerald-700 hover:to-green-800 transition-all duration-300 transform hover:scale-105"
            >
              Contactar Especialista
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacksDetalle;