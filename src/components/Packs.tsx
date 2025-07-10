import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface PackCategory {
  title: string;
  items: string;
}

const categories: PackCategory[] = [
  { title: 'Antioxidantes', items: 'Acai Berry, Algarrobo, Cacao, Cúrcuma, Té verde' },
  { title: 'Antiinflamatorios', items: 'Uña de gato, Acai Berry, Cúrcuma' },
  { title: 'Diuréticos - Aparato Urinario', items: 'Arándano, Caigua, Acai Berry, Ríñosan, Cola de caballo, Piña, Apio, Alcachofa' },
  { title: 'Dolores Musculares', items: 'Uña de gato, Chuchuasi, Hercampuri' },
  { title: 'Diabetes', items: 'Sacha inchi, Stevia, Yacón, Acai Berry, Canela, Pasuchaca' },
  { title: 'Hipertensión', items: 'Maíz morado, Sacha Inchi, Hercampuri, Perejil' },
  { title: 'Colesterol', items: 'Caigua, Maíz morado, Sacha Inchi, Yacón, Acai Berry, Té verde' },
  { title: 'Energías Bajas', items: 'Cerebral, Coca, Maca negra, Maca, Acai Berry, Moringa, Noní' },
  { title: 'Memoria', items: 'Camu camu, Cerebral, Ajonjolí negro, Maca negra, Quinua negra' },
  { title: 'Anticancerígeno', items: 'Graviola, Sacha inchi, Noní, Uña de gato, Cúrcuma, Moringa, Té negro' },
  { title: 'Alergias', items: 'Ortiga, Quemador de grasa, Adelgazante, Caigua, Acai Berry, Té verde, Hercampuri, Spirulina' },
  { title: 'Artrosis, Artritis y Osteoporosis', items: 'Colágeno, Cartílago de tiburón, Ajonjolí, Camu camu, Maca roja' },
  { title: 'Cálculos Renales', items: 'Chanca piedra' },
  { title: 'Colon Irritable', items: 'Clavo de olor, Germen de trigo, Salvado de trigo, 3 en 1, 4 en 1, 5 en 1' },
  { title: 'Próstata', items: 'Mashua, Mashua negra, Prostasan, Maca roja' },
  { title: 'Infecciones Urinarias – Vaginales', items: 'Femenino, Uñasu' },
  { title: 'Sobre Peso', items: 'Espirulina, Algas marinas' },
  { title: 'Aparato Respiratorio', items: 'Bronquison, Toosh' },
  { title: 'Hígado', items: 'Cañagua, Chancolagua, Cúrcuma, Hercampuri, Higasan, Chuchuasi' },
  { title: 'Impotencia Sexual', items: 'Maca negra, Maca roja, Algarrobito, Chuchuasi' },
  { title: 'Circulación', items: 'Ginko biloba, Hercampuri' },
  { title: 'Menopausia', items: 'Aguaje, Soya' },
  { title: 'Lactancia', items: 'Caquo, Quinua, Toosh' },
  { title: 'Ansiedad e Insomnio', items: 'Relajante, Valeriana' },
];

const gradientPalette = [
  'from-emerald-500 to-green-500',
  'from-lime-500 to-green-500',
  'from-teal-500 to-emerald-500',
  'from-green-600 to-emerald-700',
  'from-cyan-500 to-teal-500',
];

const imagePalette = [
  'https://images.pexels.com/photos/32920521/pexels-photo-32920521.jpeg',
  'https://images.pexels.com/photos/867349/pexels-photo-867349.jpeg',
  'https://images.pexels.com/photos/6028540/pexels-photo-6028540.jpeg',
  'https://images.pexels.com/photos/5900131/pexels-photo-5900131.jpeg',
  'https://images.pexels.com/photos/4041392/pexels-photo-4041392.jpeg',
  'https://images.pexels.com/photos/5997712/pexels-photo-5997712.jpeg',
];

const Packs: React.FC = () => {
  const [selected, setSelected] = useState<PackCategory | null>(null);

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
          <div className="flex space-x-8 snap-x snap-mandatory px-1">
            {categories.map((cat, idx) => (
              <div
                key={cat.title}
                onClick={() => setSelected(cat)}
                className="group w-72 flex-shrink-0 snap-center rounded-3xl h-60 shadow-2xl overflow-hidden relative transform hover:scale-105 transition-transform duration-500 cursor-pointer"
                style={{ backgroundImage: `url(${imagePalette[idx % imagePalette.length]})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-700/80 to-green-700/60 group-hover:from-emerald-600/50 group-hover:to-green-600/40 transition-colors duration-500" />

                <div className="relative z-10 p-5 h-full flex flex-col justify-between">
                  <div className="flex items-center">
                    <div className="w-9 h-9 flex items-center justify-center rounded-2xl bg-white/25 text-white backdrop-blur-sm mr-3 shadow">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-white drop-shadow-md">
                      {cat.title}
                    </h3>
                  </div>

                  <p className="text-xs text-white/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 line-clamp-2">
                    {cat.items}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal */}
        {selected && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[100] p-4" onClick={closeModal}>
            <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl relative" onClick={(e) => e.stopPropagation()}>
              <button className="absolute top-4 right-4 text-gray-500 hover:text-gray-800" onClick={closeModal}>✕</button>
              <h3 className="text-2xl font-bold mb-4 text-emerald-700 flex items-center">
                <Sparkles className="w-6 h-6 mr-2" /> {selected.title}
              </h3>
              <ul className="list-disc list-inside space-y-1 text-gray-700 max-h-80 overflow-y-auto pr-2">
                {selected.items.split(',').map((it) => (
                  <li key={it}>{it.trim()}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Packs; 