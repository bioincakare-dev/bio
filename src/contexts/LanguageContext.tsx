import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';

// Definir tipos para las traducciones
interface Translations {
    nav: {
        home: string;
        ailments: string;
        about: string;
        products: string;
        packs: string;
        contact: string;
    };
    hero: {
        slides: {
            title: string;
            subtitle: string;
            cta: string;
        }[];
        delivery: {
            onlineShop: string;
            fastDelivery: string;
        };
    };
    dolencias: {
        title: string;
        subtitle: string;
        ailments: string[];
    };
    products: {
        title: string;
        subtitle: string;
        seeMore: string;
        categories: string[];
    };
    packs: {
        title: string;
        subtitle: string;
        callToAction: {
            title: string;
            subtitle: string;
            button: string;
        };
        plantsSection: {
            title: string;
            description: string;
            features: {
                title: string;
                description: string;
            }[];
            funFact: string;
        };
        benefitsLabel: string;
        moreText: string;
        products: {
            name: string;
            type: string;
            description: string;
            benefits: string[];
        }[];
    };
    science: {
        title: string;
        subtitle: string;
        studies: {
            title: string;
            description: string;
            source: string;
        }[];
        research: {
            title: string;
            description: string;
        };
        certifications: {
            title: string;
            items: string[];
        };
    };
    footer: {
        description: string;
        quickLinks: {
            title: string;
            items: string[];
        };
        products: {
            title: string;
            items: string[];
        };
        contact: {
            title: string;
        };
        copyright: string;
        designedWith: string;
        teamCredit: string;
    };
    whatsapp: {
        tooltip: string;
    };
    about: {
        title: string;
        description: string[];
        mission: {
            title: string;
            description: string;
        };
        vision: {
            title: string;
            description: string;
        };
        values: {
            title: string;
            items: {
                title: string;
                description: string;
            }[];
        };
        stats: {
            experience: string;
            products: string;
            support: string;
        };
        learnMore: string;
    };
    packsDetalle: {
        backButton: string;
        title: string;
        subtitle: string;
        footerTitle: string;
        footerSubtitle: string;
        contactButton: string;
        categories: {
            title: string;
            description?: string;
            products: string[];
        }[];
    };
}

// Traducciones en español
const spanishTranslations: Translations = {
    nav: {
        home: 'Inicio',
        ailments: 'Dolencias',
        about: 'Nosotros',
        products: 'Productos',
        packs: 'Packs',
        contact: 'Contacto'
    },
    hero: {
        slides: [
            {
                title: 'BioInka Care',
                subtitle: 'Cuidado y Bienestar de Su Salud - Productos 100% Naturales',
                cta: 'Descubre Nuestros Productos'
            },
            {
                title: 'Suplementos Naturales Premium',
                subtitle: 'De la naturaleza peruana para tu bienestar integral',
                cta: 'Ver Packs Especiales'
            },
            {
                title: 'Antioxidantes Naturales',
                subtitle: 'Protege tu cuerpo con el poder de la naturaleza',
                cta: 'Conoce los Beneficios'
            },
            {
                title: 'Poder Antioxidante Premium',
                subtitle: 'Fórmulas concentradas para una vida más saludable',
                cta: 'Ver Productos'
            },
            {
                title: 'Entrega Rápida y Segura',
                subtitle: 'Recibe tus productos naturales donde estés',
                cta: 'Ver más'
            }
        ],
        delivery: {
            onlineShop: 'Compra Online',
            fastDelivery: 'Entrega Rápida'
        }
    },
    dolencias: {
        title: 'A GRANDES MALES, GRANDES Y NATURALES REMEDIOS.',
        subtitle: 'Todo tiene remedio, y si es un remedio natural, mejor. Aquí encuentras soluciones naturales para distintos problemas de salud.',
        ailments: [
            'ALTERACIONES NERVIOSAS',
            'CIRCULACIÓN VENOSA',
            'PROBLEMAS ARTICULARES',
            'PROBLEMAS DIGESTIVOS',
            'CÁLCULOS RENALES',
            'TRÁNSITO INTESTINAL',
            'ATENCIÓN DE HERIDAS',
            'INFECCIÓN ESTOMACAL',
            'CÓLICOS ESTOMACALES',
            'MULTIVITAMÍNICO NATURAL',
            'NIVELES DE AZÚCAR',
            'COLESTEROL',
            'RECONSTITUYENTE VIGORIZANTE',
            'RESFRIADOS VÍAS RESPIRATORIAS',
            'AFECCIONES DE PRÓSTATA',
            'CIRCULACIÓN CORAZÓN COLESTEROL',
            'ALERGIAS RESPIRATORIAS',
            'HIGIENE OCULAR',
            'CONTROL DE PESO',
            'INFECCIONES URINARIAS'
        ]
    },
    products: {
        title: 'Productos Naturales',
        subtitle: 'A grandes males, grandes y naturales remedios. Explora nuestras soluciones para tu salud, basadas en la sabiduría ancestral de las plantas peruanas.',
        seeMore: 'Ver más categorías...',
        categories: [
            'Alteraciones Nerviosas',
            'Circulación Venosa',
            'Problemas Articulares',
            'Problemas Digestivos',
            'Tránsito Intestinal',
            'Salud de la Vista',
            'Retención de Líquidos',
            'Depuración Hepática',
            'Piel y Belleza',
            'Sistema Inmunológico',
            'Multivitamínico / Memoria',
            'Niveles de Azúcar',
            'Reconstituyente / Vigorizante',
            'Resfriados Respiratorios',
            'Afecciones de Próstata',
            'Circulación Corazón / Colesterol',
            'Alergias Respiratorias',
            'Higiene Ocular',
            'Control de Peso',
            'Desarrollo Infantil'
        ]
    },
    about: {
        title: 'Sobre Nosotros',
        description: [
            'una empresa netamente peruana con amplia experiencia en la producción y venta de suplementos de fuente natural a nivel nacional e internacional, brindando asesorías, formación y posibilidades para generar hábitos y estilos de vida saludables en nuestros consumidores, utilizando como vía principal el consumo de nuestros productos, siempre a un precio muy económico.',
            'Consideramos que la prevención es un paso fundamental para mantener una vida saludable y por ello además de disponer de productos naturales específicos para tratar molestias, problemas de salud o patologías, contamos con un amplio catálogo de productos ecológicos y dietéticos destinados a la prevención de enfermedades o diversos tipos de molestias corporales o inmunológicas.'
        ],
        mission: {
            title: 'Nuestra Misión',
            description: 'Somos una empresa dedicada al bienestar de las personas, a través de la elaboración y distribución de productos naturales. Queremos establecer una estrecha relación con las personas, escuchar sus exigencias y preocupaciones, y aportar valor y excelencia en el sector de la medicina natural, con productos innovadores y eficientes que den respuestas a las demandas de nuestra sociedad.'
        },
        vision: {
            title: 'Nuestra Visión',
            description: 'Ser un lugar donde innovación, calidad, servicio, eficiencia y competitividad sean la esencia del proyecto, creando alianzas con todos los actores de la cadena, traduciendo todo ello en productos y servicios que den soluciones a las demandas de la sociedad. Para que esos beneficios lleguen a un mayor número de personas, queremos posicionarnos como una marca de referencia en cada afección tratada, contando para ello con una red de ventas estable con presencia en todo el territorio nacional.'
        },
        values: {
            title: 'Nuestros Valores',
            items: [
                {
                    title: 'Excelencia',
                    description: 'Poniendo a las personas en primer lugar para satisfacer sus demandas de bienestar.'
                },
                {
                    title: 'Innovación',
                    description: 'Profundizamos en el conocimiento de las plantas para desarrollar nuevos productos.'
                },
                {
                    title: 'Eficiencia',
                    description: 'Garantizamos que nuestros productos naturales brinden resultados reales.'
                },
                {
                    title: 'Ética',
                    description: 'Actuamos con transparencia y responsabilidad por un futuro más sostenible.'
                }
            ]
        }
    },
    packs: {
        title: 'Packs Saludables',
        subtitle: 'Descubre combinaciones pensadas para potenciar tu salud de manera integral.',
        callToAction: {
            title: '¿Quieres conocer todos nuestros productos por categorías de salud?',
            subtitle: 'Descubre nuestra guía completa con productos naturales organizados por dolencias y beneficios específicos',
            button: 'Ver Guía Completa de Productos 🌿'
        },
        plantsSection: {
            title: 'Plantas Medicinales del Perú',
            description: 'Nuestros productos provienen de la rica biodiversidad amazónica y andina del Perú, donde cada planta ha sido utilizada durante siglos por las comunidades ancestrales para el cuidado de la salud.',
            features: [
                {
                    title: 'Extractos Atomizados',
                    description: 'Concentrados de alta potencia obtenidos mediante tecnología avanzada que preserva los principios activos.'
                },
                {
                    title: 'Plantas Naturales',
                    description: 'Productos en su forma tradicional, manteniendo la integridad de la planta completa.'
                },
                {
                    title: 'Medicina Ancestral',
                    description: 'Conocimiento milenario respaldado por investigación científica moderna.'
                }
            ],
            funFact: '💡 ¿Sabías que? El Perú alberga más del 60% de la Amazonía y cuenta con más de 3,000 especies de plantas medicinales documentadas.'
        },
        benefitsLabel: 'Beneficios:',
        moreText: 'más',
        products: [
            {
                name: 'Abuta',
                type: 'Extracto Natural',
                description: 'Planta medicinal amazónica conocida por sus propiedades antiinflamatorias',
                benefits: ['Antiinflamatorio natural', 'Salud femenina', 'Propiedades antioxidantes']
            },
            {
                name: 'Chanca Piedra',
                type: 'Extracto Atomizado',
                description: 'Extracto atomizado de alta concentración para cálculos renales',
                benefits: ['Elimina cálculos renales', 'Protege el hígado', 'Diurético natural']
            },
            {
                name: 'Chanca Piedra',
                type: 'Planta Natural',
                description: 'Planta tradicional peruana para la salud renal',
                benefits: ['Salud renal', 'Propiedades diuréticas', 'Medicina tradicional']
            },
            {
                name: 'Hercampuri',
                type: 'Extracto Atomizado',
                description: 'Extracto concentrado para control de peso y colesterol',
                benefits: ['Reduce colesterol', 'Control de peso', 'Desintoxicante']
            },
            {
                name: 'Hercampuri',
                type: 'Planta Natural',
                description: 'Planta andina tradicional para la salud metabólica',
                benefits: ['Metabolismo saludable', 'Digestión', 'Purificador natural']
            },
            {
                name: 'Huarnapo',
                type: 'Extracto Atomizado',
                description: 'Extracto concentrado para vitalidad y energía',
                benefits: ['Aumenta energía', 'Vitalidad masculina', 'Fortalece el organismo']
            },
            {
                name: 'Huarnapo Macho',
                type: 'Planta Natural',
                description: 'Planta amazónica tradicional para la vitalidad',
                benefits: ['Energía natural', 'Salud masculina', 'Adaptógeno natural']
            },
            {
                name: 'Sangre de Grado',
                type: 'Extracto Atomizado',
                description: 'Extracto concentrado con propiedades cicatrizantes',
                benefits: ['Cicatrización rápida', 'Antiinflamatorio', 'Protector gástrico']
            },
            {
                name: 'Sangre de Grado',
                type: 'Planta Natural',
                description: 'Resina natural amazónica con múltiples beneficios',
                benefits: ['Medicina tradicional', 'Propiedades curativas', 'Antioxidante natural']
            },
            {
                name: 'Uña de Gato',
                type: 'Extracto Atomizado',
                description: 'Extracto concentrado del poderoso inmunomodulador amazónico',
                benefits: ['Fortalece inmunidad', 'Antiinflamatorio', 'Antioxidante potente']
            },
            {
                name: 'Maca',
                type: 'Superalimento Andino',
                description: 'Raíz andina conocida como el "ginseng peruano" por sus propiedades energizantes',
                benefits: ['Aumenta energía', 'Mejora fertilidad', 'Equilibrio hormonal', 'Resistencia física']
            },
            {
                name: 'Aguaje',
                type: 'Fruta Amazónica',
                description: 'Fruta amazónica rica en fitoestrógenos, ideal para la salud femenina',
                benefits: ['Salud hormonal femenina', 'Rico en vitamina A', 'Antioxidante natural', 'Belleza natural']
            },
            {
                name: 'Guanábana',
                type: 'Fruta Medicinal',
                description: 'Fruta tropical con potentes propiedades antioxidantes y anticancerígenas',
                benefits: ['Propiedades anticancerígenas', 'Fortalece inmunidad', 'Antioxidante potente', 'Digestivo natural']
            },
            {
                name: 'Açaí Berry',
                type: 'Superfruit Amazónico',
                description: 'Pequeña baya amazónica considerada uno de los antioxidantes más potentes del mundo',
                benefits: ['Antioxidante supremo', 'Energía natural', 'Salud cardiovascular', 'Anti-envejecimiento']
            }
        ]
    },
    science: {
        title: 'Respaldado por la Ciencia',
        subtitle: 'Cada producto está formulado basándose en investigaciones científicas rigurosas y estudios clínicos.',
        studies: [
            {
                title: 'Poder Antioxidante de los Arándanos',
                description: 'Estudios demuestran que los antioxidantes del arándano pueden reducir el estrés oxidativo en un 40%.',
                source: 'Journal of Nutritional Science, 2023'
            },
            {
                title: 'Mejora de la Función Cognitiva',
                description: 'Investigaciones revelan mejoras significativas en memoria y concentración.',
                source: 'Neuroscience Research, 2023'
            },
            {
                title: 'Fortalecimiento del Sistema Inmune',
                description: 'Los compuestos naturales incrementan la respuesta inmunitaria del organismo.',
                source: 'Immunology Today, 2023'
            }
        ],
        research: {
            title: 'Investigación Continua',
            description: 'Nuestro equipo de científicos trabaja constantemente para mejorar nuestras fórmulas y desarrollar nuevos productos basados en los últimos descubrimientos científicos.'
        },
        certifications: {
            title: 'Certificaciones y Garantías',
            items: ['FDA Aprobado', 'Certificado Orgánico', 'Laboratorio Certificado', 'ISO 9001']
        }
    },
    footer: {
        description: 'Tu salud es nuestra prioridad. Productos 100% naturales para una vida más saludable.',
        quickLinks: {
            title: 'Enlaces Rápidos',
            items: ['Inicio', 'Nosotros', 'Productos', 'Servicios', 'Contacto']
        },
        products: {
            title: 'Productos',
            items: ['Suplementos', 'Packs Saludables', 'Antioxidantes', 'Vitaminas', 'Minerales']
        },
        contact: {
            title: 'Contacto'
        },
        copyright: '© 2025 BioInka Care S.A.C. Todos los derechos reservados.',
        designedWith: 'Diseñado con',
        teamCredit: 'por el equipo de BioInka Care'
    },
    whatsapp: {
        tooltip: '¡Chatea con nosotros!'
    },
    about: {
        title: 'Sobre Nosotros',
        description: [
            'una empresa netamente peruana con amplia experiencia en la producción y venta de suplementos de fuente natural a nivel nacional e internacional, brindando asesorías, formación y posibilidades para generar hábitos y estilos de vida saludables en nuestros consumidores, utilizando como vía principal el consumo de nuestros productos, siempre a un precio muy económico.',
            'Consideramos que la prevención es un paso fundamental para mantener una vida saludable y por ello además de disponer de productos naturales específicos para tratar molestias, problemas de salud o patologías, contamos con un amplio catálogo de productos ecológicos y dietéticos destinados a la prevención de enfermedades o diversos tipos de molestias corporales o inmunológicas.'
        ],
        mission: {
            title: 'Nuestra Misión',
            description: 'Somos una empresa dedicada al bienestar de las personas, a través de la elaboración y distribución de productos naturales. Queremos establecer una estrecha relación con las personas, escuchar sus exigencias y preocupaciones, y aportar valor y excelencia en el sector de la medicina natural, con productos innovadores y eficientes que den respuestas a las demandas de nuestra sociedad.'
        },
        vision: {
            title: 'Nuestra Visión',
            description: 'Ser un lugar donde innovación, calidad, servicio, eficiencia y competitividad sean la esencia del proyecto, creando alianzas con todos los actores de la cadena, traduciendo todo ello en productos y servicios que den soluciones a las demandas de la sociedad. Para que esos beneficios lleguen a un mayor número de personas, queremos posicionarnos como una marca de referencia en cada afección tratada, contando para ello con una red de ventas estable con presencia en todo el territorio nacional.'
        },
        values: {
            title: 'Nuestros Valores',
            items: [
                {
                    title: 'Excelencia',
                    description: 'Poniendo a las personas en primer lugar para satisfacer sus demandas de bienestar.'
                },
                {
                    title: 'Innovación',
                    description: 'Profundizamos en el conocimiento de las plantas para desarrollar nuevos productos.'
                },
                {
                    title: 'Eficiencia',
                    description: 'Garantizamos que nuestros productos naturales brinden resultados reales.'
                },
                {
                    title: 'Ética',
                    description: 'Actuamos con transparencia y responsabilidad por un futuro más sostenible.'
                }
            ]
        },
        stats: {
            experience: 'Años de Experiencia',
            products: 'Productos Naturales',
            support: 'Atención al Cliente'
        },
        learnMore: 'Saber más'
    },
    packsDetalle: {
        backButton: 'Volver a Packs Saludables',
        title: 'Guía Completa de Packs Saludables',
        subtitle: 'Descubre todos nuestros productos naturales organizados por categorías de salud. Cada producto ha sido cuidadosamente seleccionado por sus propiedades medicinales tradicionales.',
        footerTitle: '¿Necesitas más información?',
        footerSubtitle: 'Nuestros productos están respaldados por siglos de medicina tradicional peruana y estudios científicos modernos.',
        contactButton: 'Contactar Especialista',
        categories: [
            {
                title: "Antioxidantes",
                products: ["Acai Berry", "Algarrobo", "Cacao", "Cúrcuma", "Te verde"]
            },
            {
                title: "Antiinflamatorios",
                products: ["Uña de gato", "Acai Berry", "Cúrcuma"]
            },
            {
                title: "Diuréticos - Aparato urinario",
                description: "Hoy en día son miles las personas van sumando a estos problemas diuréticos, en la mayoría de los casos es por el desorden alimenticio es por eso que en esta categoría les presentemos productos naturales con los que usted puede tratar y prevenir:",
                products: ["Arandano", "Caigua", "Acai Berry", "Riñosan", "Cola de caballo", "Piña", "Apio", "Alcachofa"]
            },
            {
                title: "Dolores musculares",
                products: ["Uña de gato", "Chuchuasi", "Cúrcuma", "Hercampuri"]
            },
            {
                title: "Diabéticos",
                products: ["Sacha inchi", "Stevia", "Yacon", "Acai Berry", "Canela", "Pasuchaca"]
            },
            {
                title: "Hipertensos",
                products: ["Maíz morado", "Sacha inchi", "Hercampuri", "Perejil"]
            },
            {
                title: "Colesterol",
                products: ["Caigua", "Maíz morado", "Sach inchi", "Yacon", "Acai Berry", "Te verde"]
            },
            {
                title: "Energías BAJAS",
                products: ["Cerebral", "Coca", "Maca negra", "Maca", "Acai Berry", "Moringa", "Noni"]
            },
            {
                title: "Memoria",
                products: ["Camu camu", "Cerebral", "Ajonjolí negro", "Maca negra", "Quinua negra"]
            },
            {
                title: "Anticancerígeno",
                products: ["Graviola", "Sacha inchi", "Noni", "Uña de gato", "Cúrcuma", "Moringa", "Te negro"]
            },
            {
                title: "Alergias",
                products: ["Ortiga", "Quemador de grasa", "Adelgazante", "Caigua", "Acai Berry", "Café verde", "Te verde", "Hercampuri", "Spirulina"]
            },
            {
                title: "PSORIASIS",
                description: "Es una enfermedad de causa desconocida que afecta las células de ciertas zonas de la piel. Esto da lugar a la formación de gruesas escamas, con enrojecimiento. A la fecha no existe ningún tratamiento que la cure completamente. La CALAGUALA, ejerce una acción beneficiosa sobre la piel en su conjunto y puede influir favorablemente en el curso de la enfermedad.",
                products: ["Calaguala"]
            },
            {
                title: "Ansiedad e insomnio",
                products: ["Relajante", "Valeriana"]
            },
            {
                title: "Artrosis, artritis y osteoporosis",
                products: ["Colágeno", "Cartílago de tiburón", "Ajonjolí", "Camu camu", "Maca roja"]
            },
            {
                title: "Cálculos renales",
                products: ["Chanca piedra"]
            },
            {
                title: "Laxante",
                products: ["Sen", "Ciruela", "Tamarindo"]
            },
            {
                title: "Colon irritable",
                products: ["Salvador 3", "Germen de trigo", "Salvado de trigo", "3en 1", "4 en 1", "5 en 1", "6 en 1"]
            },
            {
                title: "Próstata",
                products: ["Mashua", "Mashua negra", "Prostasan", "Maca roja"]
            },
            {
                title: "Infecciones urinarias – vaginales",
                products: ["Femenina", "Ubus"]
            },
            {
                title: "SOBRE PESO",
                description: "La Espirulina es un alga con forma de espiral con clorofila y ficocianina que la hace un superalimento gracias a su variedad de elementos nutritivos. Su poder saciante la hace un complemento imprescindible para cualquier dieta para perder peso.",
                products: ["Spirulina", "Algas marinas"]
            },
            {
                title: "Depresión",
                products: ["Quinua negra", "Sacha inchi", "Relajante"]
            },
            {
                title: "Aparato respiratorio",
                products: ["Bronquiosan", "Tocosh"]
            },
            {
                title: "Hígado",
                products: ["Carqueja", "Canchalagua", "Cúrcuma", "Hercampuri", "Higasan", "Alcachofa", "Diente de león"]
            },
            {
                title: "Impotencia sexual",
                products: ["Huanarpo macho", "Maca negra", "Algarrobo", "Chuchuasi"]
            },
            {
                title: "Circulación",
                products: ["Ortiga", "Hercampuri"]
            },
            {
                title: "Menopausia",
                products: ["Aguage", "Soya"]
            },
            {
                title: "Lactancia",
                products: ["Cacao", "Quinua", "Tocosh"]
            }
        ]
    }
};

// Traducciones en inglés
const englishTranslations: Translations = {
    nav: {
        home: 'Home',
        ailments: 'Ailments',
        about: 'About Us',
        products: 'Products',
        packs: 'Packs',
        contact: 'Contact'
    },
    hero: {
        slides: [
            {
                title: 'BioInka Care',
                subtitle: 'Health Care and Wellness - 100% Natural Products',
                cta: 'Discover Our Products'
            },
            {
                title: 'Premium Natural Supplements',
                subtitle: 'From Peruvian nature for your integral wellness',
                cta: 'See Special Packs'
            },
            {
                title: 'Natural Antioxidants',
                subtitle: 'Protect your body with the power of nature',
                cta: 'Learn About Benefits'
            },
            {
                title: 'Premium Antioxidant Power',
                subtitle: 'Concentrated formulas for a healthier life',
                cta: 'View Products'
            },
            {
                title: 'Fast and Secure Delivery',
                subtitle: 'Receive your natural products wherever you are',
                cta: 'See more'
            }
        ],
        delivery: {
            onlineShop: 'Shop Online',
            fastDelivery: 'Fast Delivery'
        }
    },
    dolencias: {
        title: 'FOR GREAT AILMENTS, GREAT AND NATURAL REMEDIES.',
        subtitle: 'Everything has a remedy, and if it\'s a natural remedy, even better. Here you\'ll find natural solutions for various health problems.',
        ailments: [
            'NERVOUS DISORDERS',
            'VENOUS CIRCULATION',
            'JOINT PROBLEMS',
            'DIGESTIVE PROBLEMS',
            'KIDNEY STONES',
            'INTESTINAL TRANSIT',
            'WOUND CARE',
            'STOMACH INFECTION',
            'STOMACH CRAMPS',
            'NATURAL MULTIVITAMIN',
            'BLOOD SUGAR LEVELS',
            'CHOLESTEROL',
            'INVIGORATING RECONSTITUTENT',
            'RESPIRATORY COLDS',
            'PROSTATE CONDITIONS',
            'HEART CIRCULATION CHOLESTEROL',
            'RESPIRATORY ALLERGIES',
            'EYE HYGIENE',
            'WEIGHT CONTROL',
            'URINARY INFECTIONS'
        ]
    },
    products: {
        title: 'Natural Products',
        subtitle: 'For great ailments, great and natural remedies. Explore our solutions for your health, based on the ancestral wisdom of Peruvian plants.',
        seeMore: 'See more categories...',
        categories: [
            'Nervous Disorders',
            'Venous Circulation',
            'Joint Problems',
            'Digestive Problems',
            'Intestinal Transit',
            'Eye Health',
            'Fluid Retention',
            'Liver Detoxification',
            'Skin and Beauty',
            'Immune System',
            'Multivitamin / Memory',
            'Blood Sugar Levels',
            'Reconstitutent / Invigorating',
            'Respiratory Colds',
            'Prostate Conditions',
            'Heart Circulation / Cholesterol',
            'Respiratory Allergies',
            'Eye Hygiene',
            'Weight Control',
            'Child Development'
        ]
    },
    about: {
        title: 'About Us',
        description: [
            'a purely Peruvian company with extensive experience in the production and sale of natural source supplements nationally and internationally, providing advice, training and possibilities to generate healthy habits and lifestyles in our consumers, using as the main route the consumption of our products, always at a very economical price.',
            'We believe that prevention is a fundamental step to maintain a healthy life and therefore, in addition to having specific natural products to treat discomfort, health problems or pathologies, we have a wide catalog of ecological and dietary products aimed at preventing diseases or various types of bodily or immunological discomfort.'
        ],
        mission: {
            title: 'Our Mission',
            description: 'We are a company dedicated to the well-being of people, through the development and distribution of natural products. We want to establish a close relationship with people, listen to their demands and concerns, and provide value and excellence in the natural medicine sector, with innovative and efficient products that respond to the demands of our society.'
        },
        vision: {
            title: 'Our Vision',
            description: 'To be a place where innovation, quality, service, efficiency and competitiveness are the essence of the project, creating alliances with all actors in the chain, translating all this into products and services that provide solutions to the demands of society. So that these benefits reach a greater number of people, we want to position ourselves as a reference brand in each treated condition, counting for this with a stable sales network with presence throughout the national territory.'
        },
        values: {
            title: 'Our Values',
            items: [
                {
                    title: 'Excellence',
                    description: 'Putting people first to meet their wellness demands.'
                },
                {
                    title: 'Innovation',
                    description: 'We deepen our knowledge of plants to develop new products.'
                },
                {
                    title: 'Efficiency',
                    description: 'We guarantee that our natural products provide real results.'
                },
                {
                    title: 'Ethics',
                    description: 'We act with transparency and responsibility for a more sustainable future.'
                }
            ]
        }
    },
    packs: {
        title: 'Healthy Packs',
        subtitle: 'Discover combinations designed to enhance your health in a comprehensive way.',
        callToAction: {
            title: 'Want to know all our products by health categories?',
            subtitle: 'Discover our complete guide with natural products organized by specific ailments and benefits',
            button: 'View Complete Product Guide 🌿'
        },
        plantsSection: {
            title: 'Medicinal Plants of Peru',
            description: 'Our products come from the rich Amazonian and Andean biodiversity of Peru, where each plant has been used for centuries by ancestral communities for health care.',
            features: [
                {
                    title: 'Atomized Extracts',
                    description: 'High-potency concentrates obtained through advanced technology that preserves active principles.'
                },
                {
                    title: 'Natural Plants',
                    description: 'Products in their traditional form, maintaining the integrity of the whole plant.'
                },
                {
                    title: 'Ancestral Medicine',
                    description: 'Millenary knowledge backed by modern scientific research.'
                }
            ],
            funFact: '💡 Did you know? Peru is home to more than 60% of the Amazon and has more than 3,000 documented medicinal plant species.'
        },
        benefitsLabel: 'Benefits:',
        moreText: 'more',
        products: [
            {
                name: 'Abuta',
                type: 'Natural Extract',
                description: 'Amazonian medicinal plant known for its anti-inflammatory properties',
                benefits: ['Natural anti-inflammatory', 'Women\'s health', 'Antioxidant properties ']
            },
            {
                name: 'Chanca Piedra',
                type: 'Atomized Extract',
                description: 'High concentration atomized extract for kidney stones',
                benefits: ['Eliminates kidney stones', 'Protects the liver', 'Natural diuretic']
            },
            {
                name: 'Chanca Piedra',
                type: 'Natural Plant',
                description: 'Traditional Peruvian plant for kidney health',
                benefits: ['Kidney health', 'Diuretic properties', 'Traditional medicine']
            },
            {
                name: 'Hercampuri',
                type: 'Atomized Extract',
                description: 'Concentrated extract for weight control and cholesterol',
                benefits: ['Reduces cholesterol', 'Weight control', 'Detoxifying']
            },
            {
                name: 'Hercampuri',
                type: 'Natural Plant',
                description: 'Traditional Andean plant for metabolic health',
                benefits: ['Healthy metabolism', 'Digestion', 'Natural purifier']
            },
            {
                name: 'Huarnapo',
                type: 'Atomized Extract',
                description: 'Concentrated extract for vitality and energy',
                benefits: ['Increases energy', 'Male vitality', 'Strengthens the body']
            },
            {
                name: 'Huarnapo Macho',
                type: 'Natural Plant',
                description: 'Traditional Amazonian plant for vitality',
                benefits: ['Natural energy', 'Men\'s health', 'Natural adaptogen']
            },
            {
                name: 'Sangre de Grado',
                type: 'Atomized Extract',
                description: 'Concentrated extract with healing properties',
                benefits: ['Fast healing', 'Anti-inflammatory', 'Gastric protector']
            },
            {
                name: 'Sangre de Grado',
                type: 'Natural Plant',
                description: 'Natural Amazonian resin with multiple benefits',
                benefits: ['Traditional medicine', 'Healing properties', 'Natural antioxidant']
            },
            {
                name: 'Uña de Gato',
                type: 'Atomized Extract',
                description: 'Concentrated extract of the powerful Amazonian immunomodulator',
                benefits: ['Strengthens immunity', 'Anti-inflammatory', 'Powerful antioxidant']
            },
            {
                name: 'Maca',
                type: 'Andean Superfood',
                description: 'Andean root known as the "Peruvian ginseng" for its energizing properties',
                benefits: ['Increases energy', 'Improves fertility', 'Hormonal balance', 'Physical endurance']
            },
            {
                name: 'Aguaje',
                type: 'Amazonian Fruit',
                description: 'Amazonian fruit rich in phytoestrogens, ideal for women\'s health',
                benefits: ['Female hormonal health', 'Rich in vitamin A', 'Natural antioxidant', 'Natural beauty']
            },
            {
                name: 'Guanábana',
                type: 'Medicinal Fruit',
                description: 'Tropical fruit with powerful antioxidant and anticancer properties',
                benefits: ['Anticancer properties', 'Strengthens immunity', 'Powerful antioxidant', 'Natural digestive']
            },
            {
                name: 'Açaí Berry',
                type: 'Amazonian Superfruit',
                description: 'Small Amazonian berry considered one of the most powerful antioxidants in the world',
                benefits: ['Supreme antioxidant', 'Natural energy', 'Cardiovascular health', 'Anti-aging']
            }
        ]
    },
    science: {
        title: 'Backed by Science',
        subtitle: 'Each product is formulated based on rigorous scientific research and clinical studies.',
        studies: [
            {
                title: 'Antioxidant Power of Blueberries',
                description: 'Studies show that blueberry antioxidants can reduce oxidative stress by 40%.',
                source: 'Journal of Nutritional Science, 2023'
            },
            {
                title: 'Improvement of Cognitive Function',
                description: 'Research reveals significant improvements in memory and concentration.',
                source: 'Neuroscience Research, 2023'
            },
            {
                title: 'Strengthening the Immune System',
                description: 'Natural compounds increase the body\'s immune response.',
                source: 'Immunology Today, 2023'
            }
        ],
        research: {
            title: 'Continuous Research',
            description: 'Our team of scientists is constantly working to improve our formulas and develop new products based on the latest scientific discoveries.'
        },
        certifications: {
            title: 'Certifications and Guarantees',
            items: ['FDA Approved', 'Organic Certified', 'Certified Laboratory', 'ISO 9001']
        }
    },
    footer: {
        description: 'Your health is our priority. 100% natural products for a healthier life.',
        quickLinks: {
            title: 'Quick Links',
            items: ['Home', 'About Us', 'Products', 'Services', 'Contact']
        },
        products: {
            title: 'Products',
            items: ['Supplements', 'Healthy Packs', 'Antioxidants', 'Vitamins', 'Minerals']
        },
        contact: {
            title: 'Contact'
        },
        copyright: '© 2025 BioInka Care S.A.C. All rights reserved.',
        designedWith: 'Designed with',
        teamCredit: 'by the BioInka Care team'
    },
    whatsapp: {
        tooltip: 'Chat with us!'
    },
    about: {
        title: 'About Us',
        description: [
            'a purely Peruvian company with extensive experience in the production and sale of natural source supplements nationally and internationally, providing advice, training and possibilities to generate healthy habits and lifestyles in our consumers, using as the main route the consumption of our products, always at a very economical price.',
            'We believe that prevention is a fundamental step to maintain a healthy life and therefore, in addition to having specific natural products to treat discomfort, health problems or pathologies, we have a wide catalog of ecological and dietary products aimed at preventing diseases or various types of bodily or immunological discomfort.'
        ],
        mission: {
            title: 'Our Mission',
            description: 'We are a company dedicated to the well-being of people, through the development and distribution of natural products. We want to establish a close relationship with people, listen to their demands and concerns, and provide value and excellence in the natural medicine sector, with innovative and efficient products that respond to the demands of our society.'
        },
        vision: {
            title: 'Our Vision',
            description: 'To be a place where innovation, quality, service, efficiency and competitiveness are the essence of the project, creating alliances with all actors in the chain, translating all this into products and services that provide solutions to the demands of society. So that these benefits reach a greater number of people, we want to position ourselves as a reference brand in each treated condition, counting for this with a stable sales network with presence throughout the national territory.'
        },
        values: {
            title: 'Our Values',
            items: [
                {
                    title: 'Excellence',
                    description: 'Putting people first to meet their wellness demands.'
                },
                {
                    title: 'Innovation',
                    description: 'We deepen our knowledge of plants to develop new products.'
                },
                {
                    title: 'Efficiency',
                    description: 'We guarantee that our natural products provide real results.'
                },
                {
                    title: 'Ethics',
                    description: 'We act with transparency and responsibility for a more sustainable future.'
                }
            ]
        },
        stats: {
            experience: 'Years of Experience',
            products: 'Natural Products',
            support: 'Customer Support'
        },
        learnMore: 'Learn More'
    },
    packsDetalle: {
        backButton: 'Back to Healthy Packs',
        title: 'Complete Healthy Packs Guide',
        subtitle: 'Discover all our natural products organized by health categories. Each product has been carefully selected for its traditional medicinal properties.',
        footerTitle: 'Need more information?',
        footerSubtitle: 'Our products are backed by centuries of Peruvian traditional medicine and modern scientific studies.',
        contactButton: 'Contact Specialist',
        categories: [
            {
                title: "Antioxidants",
                products: ["Acai Berry", "Carob", "Cocoa", "Turmeric", "Green Tea"]
            },
            {
                title: "Anti-inflammatories",
                products: ["Cat's Claw", "Acai Berry", "Turmeric"]
            },
            {
                title: "Diuretics - Urinary System",
                description: "Today thousands of people are adding to these diuretic problems, in most cases it is due to eating disorders, which is why in this category we present natural products with which you can treat and prevent:",
                products: ["Cranberry", "Caigua", "Acai Berry", "Riñosan", "Horsetail", "Pineapple", "Celery", "Artichoke"]
            },
            {
                title: "Muscle Pain",
                products: ["Cat's Claw", "Chuchuasi", "Turmeric", "Hercampuri"]
            },
            {
                title: "Diabetics",
                products: ["Sacha Inchi", "Stevia", "Yacon", "Acai Berry", "Cinnamon", "Pasuchaca"]
            },
            {
                title: "Hypertensive",
                products: ["Purple Corn", "Sacha Inchi", "Hercampuri", "Parsley"]
            },
            {
                title: "Cholesterol",
                products: ["Caigua", "Purple Corn", "Sacha Inchi", "Yacon", "Acai Berry", "Green Tea"]
            },
            {
                title: "LOW Energy",
                products: ["Cerebral", "Coca", "Black Maca", "Maca", "Acai Berry", "Moringa", "Noni"]
            },
            {
                title: "Memory",
                products: ["Camu Camu", "Cerebral", "Black Sesame", "Black Maca", "Black Quinoa"]
            },
            {
                title: "Anticancer",
                products: ["Soursop", "Sacha Inchi", "Noni", "Cat's Claw", "Turmeric", "Moringa", "Black Tea"]
            },
            {
                title: "Allergies",
                products: ["Nettle", "Fat Burner", "Slimming", "Caigua", "Acai Berry", "Green Coffee", "Green Tea", "Hercampuri", "Spirulina"]
            },
            {
                title: "PSORIASIS",
                description: "It is a disease of unknown cause that affects the cells of certain areas of the skin. This gives rise to the formation of thick scales, with redness. To date there is no treatment that completely cures it. CALAGUALA exerts a beneficial action on the skin as a whole and can favorably influence the course of the disease.",
                products: ["Calaguala"]
            },
            {
                title: "Anxiety and Insomnia",
                products: ["Relaxant", "Valerian"]
            },
            {
                title: "Arthrosis, Arthritis and Osteoporosis",
                products: ["Collagen", "Shark Cartilage", "Sesame", "Camu Camu", "Red Maca"]
            },
            {
                title: "Kidney Stones",
                products: ["Stone Breaker"]
            },
            {
                title: "Laxative",
                products: ["Senna", "Plum", "Tamarind"]
            },
            {
                title: "Irritable Colon",
                products: ["Salvador 3", "Wheat Germ", "Wheat Bran", "3 in 1", "4 in 1", "5 in 1", "6 in 1"]
            },
            {
                title: "Prostate",
                products: ["Mashua", "Black Mashua", "Prostasan", "Red Maca"]
            },
            {
                title: "Urinary - Vaginal Infections",
                products: ["Feminine", "Ubus"]
            },
            {
                title: "OVERWEIGHT",
                description: "Spirulina is a spiral-shaped algae with chlorophyll and phycocyanin that makes it a superfood thanks to its variety of nutritional elements. Its satiating power makes it an essential complement for any weight loss diet.",
                products: ["Spirulina", "Sea Algae"]
            },
            {
                title: "Depression",
                products: ["Black Quinoa", "Sacha Inchi", "Relaxant"]
            },
            {
                title: "Respiratory System",
                products: ["Bronquiosan", "Tocosh"]
            },
            {
                title: "Liver",
                products: ["Carqueja", "Canchalagua", "Turmeric", "Hercampuri", "Higasan", "Artichoke", "Dandelion"]
            },
            {
                title: "Sexual Impotence",
                products: ["Huanarpo Male", "Black Maca", "Carob", "Chuchuasi"]
            },
            {
                title: "Circulation",
                products: ["Nettle", "Hercampuri"]
            },
            {
                title: "Menopause",
                products: ["Aguaje", "Soy"]
            },
            {
                title: "Lactation",
                products: ["Cocoa", "Quinoa", "Tocosh"]
            }
        ]
    }
};

// Tipo para el contexto
interface LanguageContextType {
    language: 'es' | 'en';
    setLanguage: (lang: 'es' | 'en') => void;
    t: Translations;
}

// Crear el contexto
const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Proveedor del contexto
export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguage] = useState<'es' | 'en'>(() => {
        // Intentar obtener el idioma guardado en localStorage
        const savedLanguage = localStorage.getItem('language');
        return (savedLanguage === 'en' || savedLanguage === 'es') ? savedLanguage : 'es';
    });

    // Obtener las traducciones según el idioma seleccionado
    const t = language === 'es' ? spanishTranslations : englishTranslations;

    // Guardar el idioma en localStorage cuando cambie
    useEffect(() => {
        localStorage.setItem('language', language);
    }, [language]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, t }}>
            {children}
        </LanguageContext.Provider>
    );
};

// Hook personalizado para usar el contexto
export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};