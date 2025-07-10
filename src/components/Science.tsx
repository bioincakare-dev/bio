import React from 'react';
import { Microscope, Award, CheckCircle, TrendingUp } from 'lucide-react';

const studies = [
  {
    title: 'Poder Antioxidante de los Arándanos',
    description: 'Estudios demuestran que los antioxidantes del arándano pueden reducir el estrés oxidativo en un 40%.',
    source: 'Journal of Nutritional Science, 2023',
    percentage: 40
  },
  {
    title: 'Mejora de la Función Cognitiva',
    description: 'Investigaciones revelan mejoras significativas en memoria y concentración.',
    source: 'Neuroscience Research, 2023',
    percentage: 35
  },
  {
    title: 'Fortalecimiento del Sistema Inmune',
    description: 'Los compuestos naturales incrementan la respuesta inmunitaria del organismo.',
    source: 'Immunology Today, 2023',
    percentage: 28
  }
];

const certifications = [
  { name: 'FDA Aprobado', img: 'https://media.istockphoto.com/id/1250459175/es/vector/sello-vectorial-aprobado-por-la-fda-de-la-administraci%C3%B3n-de-alimentos-y-medicamentos-de-ee-uu.jpg?s=612x612&w=0&k=20&c=yuAHb-9tM3GIqK27hfHIhBBEy-Mzq_yRhxHd4HFkc4k=' },
  { name: 'Certificado Orgánico', img: 'https://adex-b2peru.s3.amazonaws.com/userfiles/product/photos/32_615343f06ac6b.png' },
  { name: 'Laboratorio Certificado', img: 'https://static.vecteezy.com/system/resources/previews/022/050/036/non_2x/lab-certified-icon-style-vector.jpg' },
  { name: 'ISO 9001', img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYD6n6Tb-bSHtcKLa5a9Jl1VRl1UdDCcDpfA&s' }
];

const Science: React.FC = () => {
  return (
    <section id="ciencia" className="py-24 bg-gradient-to-br from-emerald-50 to-green-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Respaldado por la
            <span className="block bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Ciencia
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Cada producto está formulado basándose en investigaciones científicas rigurosas y estudios clínicos.
          </p>
        </div>

        {/* Studies */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            {studies.map((study, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300" data-aos="fade-right" data-aos-delay={index * 100}>
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-emerald-500 to-green-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Microscope className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{study.title}</h3>
                    <p className="text-gray-600 mb-3">{study.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-emerald-600 font-medium">{study.source}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-2xl font-bold text-green-600">{study.percentage}%</span>
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right Column - Visual */}
          <div className="relative" data-aos="fade-left">
            <div className="bg-gradient-to-br from-emerald-600 to-green-600 rounded-3xl p-8 h-full flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-32 h-32 mx-auto mb-6 bg-white/20 rounded-full flex items-center justify-center animate-spin-slow">
                  <Microscope className="w-16 h-16" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Investigación Continua</h3>
                <p className="text-emerald-100 leading-relaxed">
                  Nuestro equipo de científicos trabaja constantemente para mejorar nuestras fórmulas y desarrollar nuevos productos basados en los últimos descubrimientos científicos.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div className="bg-white rounded-2xl p-8 shadow-lg" data-aos="fade-up">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Certificaciones y Garantías</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="text-center group" data-aos="zoom-in" data-aos-delay={index * 100}>
                <div className="w-16 h-16 mx-auto mb-4 rounded-xl overflow-hidden group-hover:scale-110 transition-transform duration-300 shadow-lg bg-white">
                  <img src={cert.img} alt={cert.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="font-semibold text-gray-900">{cert.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Science; 