import React, { useState } from 'react';
import { Target, Eye, Heart, Award, Leaf, Sparkles, ArrowRight } from 'lucide-react';
import logoImg from './public/logo.jpeg';

const About: React.FC = () => {
  const [activeValue, setActiveValue] = useState<number | null>(null);

  const values = [
    {
      icon: <Target className="w-8 h-8 text-green-600" />, // using Target icon for excellence
      title: "Excelencia",
      description: "Poniendo a las personas en primer lugar para satisfacer sus demandas de bienestar.",
      gradient: "from-green-50 to-emerald-100"
    },
    {
      icon: <Award className="w-8 h-8 text-emerald-600" />,
      title: "Innovación",
      description: "Profundizamos en el conocimiento de las plantas para desarrollar nuevos productos.",
      gradient: "from-emerald-50 to-green-100"
    },
    {
      icon: <Leaf className="w-8 h-8 text-lime-600" />,
      title: "Eficiencia",
      description: "Garantizamos que nuestros productos naturales brinden resultados reales.",
      gradient: "from-lime-50 to-green-100"
    },
    {
      icon: <Heart className="w-8 h-8 text-green-700" />,
      title: "Ética",
      description: "Actuamos con transparencia y responsabilidad por un futuro más sostenible.",
      gradient: "from-green-100 to-emerald-50"
    }
  ];

  const stats = [
    { number: "10+", label: "Años de Experiencia", icon: <Target className="w-6 h-6" /> },
    { number: "200+", label: "Productos Naturales", icon: <Leaf className="w-6 h-6" /> },
    { number: "24/7", label: "Atención al Cliente", icon: <Heart className="w-6 h-6" /> }
  ];

  return (
    <section id="nosotros" className="py-20 bg-gradient-to-br from-white via-green-50/20 to-emerald-50/30 relative overflow-hidden">
      {/* Enhanced background animations */}
      <div className="absolute inset-0">
        <div className="absolute top-10 right-10 w-96 h-96 bg-green-100/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 left-10 w-80 h-80 bg-emerald-100/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-lime-100/20 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-8 h-8 text-white animate-pulse" />
          </div>
          <h2 className="text-5xl font-bold bg-gradient-to-r from-green-700 via-emerald-600 to-green-800 bg-clip-text text-transparent mb-6">
            Sobre Nosotros
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            una empresa netamente peruana con amplia experiencia en la producción y venta de suplementos de fuente natural a nivel nacional e internacional, brindando asesorías, formación y posibilidades para generar hábitos y estilos de vida saludables en nuestros consumidores, utilizando como vía principal el consumo de nuestros productos, siempre a un precio muy económico.
            <br/><br/>
            Consideramos que la prevención es un paso fundamental para mantener una vida saludable y por ello además de disponer de productos naturales específicos para tratar molestias, problemas de salud o patologías, contamos con un amplio catálogo de productos ecológicos y dietéticos destinados a la prevención de enfermedades o diversos tipos de molestias corporales o inmunológicas.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          {/* Enhanced Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
            <img
              src={logoImg}
              alt="BioInka Logo"
              className="relative w-full h-96 object-contain bg-white rounded-3xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500 p-8"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-green-900/40 to-transparent rounded-3xl" />
            
            {/* Floating elements */}
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg animate-pulse">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
          </div>
          
          {/* Enhanced Content */}
          <div className="space-y-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-green-200/30 rounded-full -translate-y-16 translate-x-16 blur-xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg mr-4">
                    <Target className="w-10 h-10 text-green-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Nuestra Misión</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Somos una empresa dedicada al bienestar de las personas, a través de la elaboración y distribución de productos naturales. Queremos establecer una estrecha relación con las personas, escuchar sus exigencias y preocupaciones, y aportar valor y excelencia en el sector de la medicina natural, con productos innovadores y eficientes que den respuestas a las demandas de nuestra sociedad.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-br from-emerald-50 to-green-100 p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-1 relative overflow-hidden">
              <div className="absolute bottom-0 left-0 w-28 h-28 bg-emerald-200/30 rounded-full translate-y-14 -translate-x-14 blur-xl"></div>
              <div className="relative z-10">
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg mr-4">
                    <Eye className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-800">Nuestra Visión</h3>
                </div>
                <p className="text-gray-700 leading-relaxed text-lg">
                  Ser un lugar donde innovación, calidad, servicio, eficiencia y competitividad sean la esencia del proyecto, creando alianzas con todos los actores de la cadena, traduciendo todo ello en productos y servicios que den soluciones a las demandas de la sociedad. Para que esos beneficios lleguen a un mayor número de personas, queremos posicionarnos como una marca de referencia en cada afección tratada, contando para ello con una red de ventas estable con presencia en todo el territorio nacional.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Enhanced Values */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {values.map((value, index) => (
            <div
              key={index}
              className={`group text-center p-8 bg-gradient-to-br ${value.gradient} rounded-3xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3 hover:rotate-1 cursor-pointer relative overflow-hidden`}
              onMouseEnter={() => setActiveValue(index)}
              onMouseLeave={() => setActiveValue(null)}
            >
              {/* Animated background */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-1 h-1 bg-green-400 rounded-full animate-ping"
                    style={{
                      top: `${Math.random() * 100}%`,
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${i * 300}ms`,
                      animationDuration: '2s'
                    }}
                  />
                ))}
              </div>

              {/* Glow effect */}
              <div className="absolute -inset-1 bg-gradient-to-r from-green-400 to-emerald-500 rounded-3xl blur opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10" />
              
              <div className="relative z-10">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                  {value.icon}
                </div>
                <h4 className="text-2xl font-bold text-gray-800 mb-4 group-hover:text-green-800 transition-colors duration-300">
                  {value.title}
                </h4>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {value.description}
                </p>
                
                {activeValue === index && (
                  <div className="mt-4 flex items-center justify-center text-green-600 animate-fade-in">
                    <span className="font-semibold mr-2">Saber más</span>
                    <ArrowRight className="w-4 h-4 animate-bounce" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
        
        {/* Statistics section removed */}
      </div>
    </section>
  );
};

export default About;