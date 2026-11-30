import { CategoryCard, Product } from '../types';
import { categoriesData, productsData } from '../data/products';
import { Language } from './LanguageContext';

interface LocalizedCategoryOverride {
  title: string;
  subtitle: string;
}

interface LocalizedProductOverride {
  tagline: string;
  categoryLabel: string;
  description: string;
  badge?: Product['badge'];
  badgeLabel?: string;
  features: string[];
  techSpecs: {
    potencia?: string;
    temperatura?: string;
    tecnologia: string;
    garantia: string;
    material?: string;
  };
  b2bLogistics?: {
    packaging: string;
    commercialTerms: string;
  };
}

const categoryOverrides: Record<Exclude<Language, 'ca'>, Record<CategoryCard['id'], LocalizedCategoryOverride>> = {
  es: {
    planxes: {
      title: 'Planchas de pelo VÉLORA',
      subtitle: 'Gama completa: Clásica, Leopardo Gold, Placas Anchas 45mm y Precisión',
    },
    'leopard-tools': {
      title: 'Campaña Leopard Power Tools',
      subtitle: 'Planchas, onduladoras, cepillos y rizadores con estampado exclusivo de leopardo',
    },
    rissadors: {
      title: 'Rizadores y onduladores VÉLORA',
      subtitle: 'Ondas de pasarela y rizos definidos con tecnología antiquemaduras',
    },
    raspalls: {
      title: 'Cepillos eléctricos VÉLORA',
      subtitle: 'Volumen y alisado sedoso con flujo de aire iónico y edición leopardo',
    },
    assecadors: {
      title: 'Secadores profesionales VÉLORA',
      subtitle: 'Motores digitales supersónicos de secado ultrarrápido sin daño térmico',
    },
    accessoris: {
      title: 'Diademas, coleteros y pinzas VÉLORA',
      subtitle: 'Terciopelo clásico noble, coleteros de seda de morera y pinzas de acetato leopardo',
    },
  },
  en: {
    planxes: {
      title: 'VÉLORA Hair Straighteners',
      subtitle: 'Full range: Classic, Leopard Edition, Wide Plates 45mm & Precision',
    },
    'leopard-tools': {
      title: 'Leopard Power Tools Campaign',
      subtitle: 'Straighteners, wavers, brushes & curlers dressed in signature leopard print',
    },
    rissadors: {
      title: 'VÉLORA Curlers & Wavers',
      subtitle: 'Runway waves and sculpted curls with anti-burn protective engineering',
    },
    raspalls: {
      title: 'VÉLORA Electric Brushes',
      subtitle: 'Silky volume and smoothing with ionic airflow and leopard edition styling',
    },
    assecadors: {
      title: 'VÉLORA Pro Hair Dryers',
      subtitle: 'Supersonic digital motors for ultra-fast drying without thermal damage',
    },
    accessoris: {
      title: 'Headbands, Scrunchies & Clips',
      subtitle: 'Noble velvet headbands, pure mulberry silk scrunchies & leopard acetate clips',
    },
  },
  fr: {
    planxes: {
      title: 'Lisseurs VÉLORA',
      subtitle: 'Gamme complète : Classique, Leopard Edition, Plaques Larges 45mm & Précision',
    },
    'leopard-tools': {
      title: 'Campagne Leopard Power Tools',
      subtitle: 'Lisseurs, wavers, brosses et boucleurs habillés de notre imprimé léopard exclusif',
    },
    rissadors: {
      title: 'Boucleurs & Onduleurs VÉLORA',
      subtitle: 'Ondulations défilé et boucles définies avec protection anti-brûlure',
    },
    raspalls: {
      title: 'Brosses électriques VÉLORA',
      subtitle: 'Volume et lissage soyeux à flux d’air ionique et édition léopard',
    },
    assecadors: {
      title: 'Sèche-cheveux professionnels VÉLORA',
      subtitle: 'Moteurs numériques supersoniques à séchage ultra-rapide sans agression thermique',
    },
    accessoris: {
      title: 'Serre-têtes, chouchous & pinces VÉLORA',
      subtitle: 'Velours noble classique, chouchous en soie de mûrier et pinces en acétate léopard',
    },
  },
};

const productOverrides: Record<Exclude<Language, 'ca'>, Record<string, LocalizedProductOverride>> = {
  es: {
    'velora-silk-pro': {
      tagline: 'Plancha profesional de titanio pulido y cerámica iónica',
      categoryLabel: 'Planchas de pelo VÉLORA',
      description:
        'La plancha insignia VÉLORA con sensor predictivo SmartHeat™ que ajusta la temperatura 250 veces por segundo. Consigue un alisado cristal ultrasedoso en una sola pasada, sellando la cutícula capilar con acabado burdeos y oro champán.',
      badgeLabel: 'Más vendido',
      features: [
        'Placas flotantes de titanio y recubrimiento cerámico ultrasuave',
        'Rango térmico de precisión: 140°C a 230°C con memoria inteligente',
        'Financiación disponible en 3 cuotas de 63,00 € sin intereses',
        'Generador iónico dual de 10 millones de iones/cm³ anti-frizz',
      ],
      techSpecs: {
        temperatura: '140°C - 230°C (Digital LED)',
        tecnologia: 'SmartHeat™ Sensor & Nano-Titanium',
        potencia: '55W · Voltaje Universal 110-240V',
        garantia: '3 años de garantía oficial',
      },
      b2bLogistics: {
        packaging: 'Caja master exportación (12 ud.) / Palet EUR',
        commercialTerms: 'Incoterms DDP / Certificación CE',
      },
    },
    'velora-silk-pro-leopard': {
      tagline: 'Plancha profesional de titanio y carcasa estilizada con estampado de leopardo',
      categoryLabel: 'Planchas de pelo VÉLORA',
      description:
        'Edición de diseño VÉLORA con carcasa ergonómica decorada con un sutil patrón de leopardo cálido sobre fondo burdeos. Placas flotantes de titanio pulido que se deslizan suavemente para un alisado espejo duradero.',
      badgeLabel: 'Edición Leopardo',
      features: [
        'Carcasa ergonómica de alta resistencia térmica con patrón de leopardo noble',
        'Placas cerámicas de titanio pulido con sensores de temperatura constante',
        'Financiación disponible en 3 cuotas de 69,67 € sin intereses',
        'Incluye estuche térmico de viaje a juego con patrón de leopardo',
      ],
      techSpecs: {
        temperatura: '140°C - 235°C (Sensor de infrarrojos)',
        tecnologia: 'SmartHeat™ Leopard Matrix & Ultra-Glide Titanium',
        potencia: '60W · Cable giratorio 360° reforzado',
        garantia: '3 años de garantía oficial',
      },
      b2bLogistics: {
        packaging: 'Caja master exportación (10 ud.) / Palet EUR',
        commercialTerms: 'Incoterms DDP / Certificación CE',
      },
    },
    'velora-titanium-wide': {
      tagline: 'Plancha profesional de placas anchas para cabellos largos, rizados o rebeldes',
      categoryLabel: 'Planchas de pelo VÉLORA',
      description:
        'Diseñada expresamente para quienes tienen mucho cabello o rizos densos. Sus placas extraanchas de 45 mm cubren el doble de superficie en cada pasada, reduciendo el tiempo de alisado a la mitad sin resecar las puntas.',
      badgeLabel: 'Nuevo',
      features: [
        'Placas anchas de 45 mm en oro champán para máxima cobertura',
        'Ideal para cabellos rizados, gruesos, afro o extralargos',
        'Financiación en 3 cuotas de 65,00 € sin intereses',
        'Calor infrarrojo que penetra en la corteza conservando la hidratación',
      ],
      techSpecs: {
        temperatura: '150°C - 230°C (6 ajustes digitales)',
        tecnologia: 'Dual Heat Wide Titanium & Moisture Lock',
        potencia: '70W · Calentamiento ultrarrápido en 15s',
        garantia: '3 años de garantía oficial',
      },
      b2bLogistics: {
        packaging: 'Caja master exportación (12 ud.) / Palet EUR',
        commercialTerms: 'Incoterms DDP / Certificación CE',
      },
    },
    'velora-precision-slim': {
      tagline: 'Plancha compacta de precisión para flequillos, cabellos cortos y raíces',
      categoryLabel: 'Planchas de pelo VÉLORA',
      description:
        'Herramienta de precisión milimétrica con placas de 20 mm. Permite llegar directamente a la raíz para eliminar el encrespamiento rebelde, dar forma a flequillos o esculpir bucles compactos.',
      badgeLabel: 'Favorito',
      features: [
        'Cuerpo ultraestrecho y ligero (solo 280g) para control total en cortes cortos',
        'Borde curvo ergonómico que facilita crear rizos desde la base',
        'Financiación en 3 cuotas de 51,67 € sin intereses',
        'Bloqueo de placas y voltaje universal para viajar a cualquier país',
      ],
      techSpecs: {
        temperatura: '160°C - 220°C',
        tecnologia: 'Micro-Ceramic Slim Core',
        potencia: '40W · Voltaje Universal',
        garantia: '2 años de garantía oficial',
      },
    },
    'velora-wave-styler-leopard': {
      tagline: 'Onduladora profesional de triple cilindro cerámico con estampado de leopardo',
      categoryLabel: 'Rizadores y onduladores VÉLORA',
      description:
        'Nuestra onduladora de ondas al agua vestida con cilindros cerámicos estampados en patrón de leopardo cálido. Crea ondas profundas y sedosas estilo alfombra roja con un diseño felino inigualable.',
      badgeLabel: 'Edición Leopardo',
      features: [
        'Tres cilindros de 32 mm con cerámica de turmalina y motivo de leopardo termorresistente',
        'Financiación disponible en 3 cuotas de 53,00 € sin intereses',
        'Puntas aisladas frías y soporte de seguridad incorporado',
        'Ondas voluptuosas que duran intactas hasta 48 horas',
      ],
      techSpecs: {
        temperatura: '150°C - 220°C (Control digital)',
        tecnologia: 'Triple Barrel Leopard Tourmaline',
        potencia: '85W · Calentamiento PTC instantáneo',
        garantia: '3 años de garantía oficial',
      },
    },
    'velora-air-brush-leopard': {
      tagline: 'Cepillo secador voluminizador ovalado 4 en 1 con acabado de leopardo',
      categoryLabel: 'Cepillos eléctricos VÉLORA',
      description:
        'Seca, da volumen y alisa con una sola herramienta. Esta edición especial del Air Brush VÉLORA incorpora mango ergonómico con patrón de leopardo y tecnología de flujo de aire iónico para un acabado sedoso sin encrespamiento.',
      badgeLabel: 'Edición Leopardo',
      features: [
        'Cabezal ovalado ergonómico con flujo de aire 360° y púas mixtas suaves',
        'Financiación disponible en 3 cuotas de 48,33 € sin intereses',
        'Tecnología de flujo de aire iónico de 1200W con 3 niveles térmicos',
        'Mango de tacto suave con acabado mate de leopardo',
      ],
      techSpecs: {
        potencia: '1200W motor de alto rendimiento',
        tecnologia: 'Leopard Ionic Airflow & Ceramic Core',
        temperatura: '3 velocidades y golpe de aire frío',
        garantia: '2 años de garantía oficial',
      },
    },
    'velora-curl-luxe-leopard': {
      tagline: 'Rizador automático bidireccional con cámara cerámica y detalles de leopardo',
      categoryLabel: 'Rizadores y onduladores VÉLORA',
      description:
        'Rizos simétricos en 8 segundos sin enredos. Edición especial con acabados de leopardo en la carcasa protectora antiquemaduras y barril de turmalina dorada.',
      badgeLabel: 'Edición Leopardo',
      features: [
        'Cámara giratoria automática con acabado de leopardo y cierre magnético',
        'Financiación disponible en 3 cuotas de 59,67 € sin intereses',
        '4 ajustes de tiempo acústico (8s a 14s) para rizos suaves o muy definidos',
        'Infusión de argán que protege el brillo natural',
      ],
      techSpecs: {
        temperatura: '160°C - 210°C (4 niveles)',
        tecnologia: 'Auto-Wrap Leopard Ceramic Chamber',
        potencia: '45W · Batería / Cable giratorio 360°',
        garantia: '3 años de garantía oficial',
      },
    },
    'velora-gloss-dryer': {
      tagline: 'Secador profesional de alta velocidad con motor sónico',
      categoryLabel: 'Secadores profesionales VÉLORA',
      description:
        'Potencia compacta e ingeniería acústica refinada. Motor digital brushless de 110.000 rpm con sensor NTC inteligente que mide el calor 100 veces por segundo.',
      badgeLabel: 'Pro Choice',
      features: [
        'Motor digital brushless de 110.000 rpm con sonido amortiguado (< 68 dB)',
        'Financiación disponible en 3 cuotas de 73,00 € sin intereses',
        'Emisión de 200 millones de iones negativos para un brillo sin precedentes',
        'Incluye 2 boquillas magnéticas y difusor de rizos',
      ],
      techSpecs: {
        potencia: '1600W de rendimiento ultrasónico',
        tecnologia: 'Supersonic Brushless V9 & Smart NTC Sensor',
        temperatura: '4 temperaturas + botón de aire frío',
        garantia: '3 años de garantía oficial',
      },
    },
    'velora-smooth-brush': {
      tagline: 'Cepillo alisador térmico con púas 3D de alta densidad',
      categoryLabel: 'Cepillos eléctricos VÉLORA',
      description:
        'La solución rápida para alisar el cabello conservando su movimiento y volumen natural. Púas cerámicas 3D que calientan cada mechón suavemente.',
      badgeLabel: 'Favorito',
      features: [
        'Púas cerámicas térmicas recubiertas con infusión de queratina',
        'Financiación disponible en 3 cuotas de 38,33 € sin intereses',
        'Púas exteriores antiquemaduras para uso seguro cerca del cuero cabelludo',
        'Pantalla LED con 5 ajustes de temperatura',
      ],
      techSpecs: {
        temperatura: '150°C - 210°C',
        tecnologia: '3D Ceramic Heat Matrix',
        potencia: '50W · Eficiencia energética A+',
        garantia: '2 años de garantía oficial',
      },
    },
    'velora-leopard-scrunchies': {
      tagline: 'Dúo de coleteros de seda pura de morera con estampado de leopardo y terciopelo',
      categoryLabel: 'Diademas, coleteros y pinzas VÉLORA',
      description:
        'El toque de sofisticación definitivo para recoger el cabello sin fricción. 100% seda de morera de 22 mommes con estampado de leopardo dorado y terciopelo burdeos.',
      badgeLabel: 'Edición Leopardo',
      features: [
        '100% Seda de morera pura de grado 6A (22 mommes) + terciopelo burdeos italiano',
        'Financiación en 3 cuotas de 13,00 €',
        'Elástico interior de alta durabilidad que no pellizca ni arranca el cabello',
        'Presentado en estuche rígido de regalo con cierre magnético',
      ],
      techSpecs: {
        material: 'Seda de morera 100% & terciopelo de alta densidad',
        tecnologia: 'Zero Friction Anti-Breakage Silk Weave',
        garantia: 'Garantía artesanal VÉLORA',
      },
    },
    'velora-classic-velvet-headband': {
      tagline: 'Diadema acolchada clásica de terciopelo burdeos italiano liso con ribete dorado',
      categoryLabel: 'Diademas, coleteros y pinzas VÉLORA',
      description:
        'Diadema acolchada de alta costura en terciopelo burdeos puro y liso (sin estampado animal), adornada exclusivamente con ribetes en hilo de oro champán. Comodidad absoluta sin presión.',
      badgeLabel: 'Artesanal',
      features: [
        'Estructura ergonómica Memory-Flex que no presiona detrás de las orejas',
        'Financiación en 3 cuotas de 14,00 €',
        'Tejido de terciopelo burdeos noble con forro interior de satén antideslizante',
        'Diseño minimalista atemporal ideal para cualquier ocasión',
      ],
      techSpecs: {
        material: 'Terciopelo italiano 100% algodón & resina flexible',
        tecnologia: 'Pressure-Free Comfort Fit Arch',
        garantia: 'Garantía de calidad VÉLORA',
      },
    },
    'velora-acetate-clawclips': {
      tagline: 'Set de 2 pinzas ergonómicas de peinado en acetato italiano con estampado leopardo',
      categoryLabel: 'Diademas, coleteros y pinzas VÉLORA',
      description:
        'Dos pinzas ergonómicas para recoger moños elegantes o semirecogidos. Elaboradas en acetato vegetal pulido a mano con motivo de leopardo brillante en ámbar y chocolate.',
      badgeLabel: 'Edición Leopardo',
      features: [
        'Acetato vegetal pulido a mano con acabado espejo ultrabrillante',
        'Financiación en 3 cuotas de 10,67 €',
        'Dientes curvados que sujetan sin marcar el cabello',
        'Muelle reforzado en oro champán resistente a la humedad',
      ],
      techSpecs: {
        material: 'Acetato de celulosa ecológico & oro champán',
        tecnologia: 'High-Tension Double Spring Mechanism',
        garantia: 'Garantía de durabilidad VÉLORA',
      },
    },
  },
  en: {
    'velora-silk-pro': {
      tagline: 'Professional polished titanium and ionic ceramic straightener',
      categoryLabel: 'VÉLORA Hair Straighteners',
      description:
        'VÉLORA’s flagship straightener featuring predictive SmartHeat™ sensing that calibrates temperature 250 times per second. Achieves ultra-silky glass hair in a single pass while sealing the cuticle in burgundy and champagne gold.',
      badgeLabel: 'Bestseller',
      features: [
        'Floating titanium plates with ultra-smooth ceramic coating',
        'Precision thermal range: 140°C to 230°C with smart memory',
        '0% APR financing available in 3 installments of €63.00',
        'Dual 10M ions/cm³ anti-frizz ionic generator',
      ],
      techSpecs: {
        temperatura: '140°C - 230°C (Digital LED)',
        tecnologia: 'SmartHeat™ Sensor & Nano-Titanium',
        potencia: '55W · Universal Voltage 110-240V',
        garantia: '3-year official warranty',
      },
      b2bLogistics: {
        packaging: 'Export master carton (12 pcs) / EUR Pallet',
        commercialTerms: 'DDP Incoterms / CE Certification',
      },
    },
    'velora-silk-pro-leopard': {
      tagline: 'Professional titanium straightener with sleek leopard-printed chassis',
      categoryLabel: 'VÉLORA Hair Straighteners',
      description:
        'Signature VÉLORA design edition featuring an ergonomic housing adorned with a warm leopard motif over deep burgundy. Mirror-polished titanium floating plates glide effortlessly for lasting glass-like shine.',
      badgeLabel: 'Leopard Edition',
      features: [
        'Heat-resistant ergonomic housing with refined leopard motif',
        'Polished titanium ceramic plates with constant temperature sensors',
        '0% APR financing available in 3 installments of €69.67',
        'Includes matching leopard thermal travel pouch',
      ],
      techSpecs: {
        temperatura: '140°C - 235°C (Infrared Sensor)',
        tecnologia: 'SmartHeat™ Leopard Matrix & Ultra-Glide Titanium',
        potencia: '60W · Reinforced 360° swivel cord',
        garantia: '3-year official warranty',
      },
      b2bLogistics: {
        packaging: 'Export master carton (10 pcs) / EUR Pallet',
        commercialTerms: 'DDP Incoterms / CE Certification',
      },
    },
    'velora-titanium-wide': {
      tagline: 'Professional wide-plate straightener for long, curly, or thick hair',
      categoryLabel: 'VÉLORA Hair Straighteners',
      description:
        'Engineered specifically for abundant, thick, or dense curly hair. Extra-wide 45mm plates cover double the surface per pass, cutting straightening time in half without drying ends.',
      badgeLabel: 'New',
      features: [
        '45mm wide champagne-gold plates for maximum coverage',
        'Ideal for curly, coarse, textured, or extra-long hair',
        '0% APR financing in 3 installments of €65.00',
        'Infrared heat penetrates the cortex while locking in moisture',
      ],
      techSpecs: {
        temperatura: '150°C - 230°C (6 digital presets)',
        tecnologia: 'Dual Heat Wide Titanium & Moisture Lock',
        potencia: '70W · Ultra-fast 15s heat-up',
        garantia: '3-year official warranty',
      },
      b2bLogistics: {
        packaging: 'Export master carton (12 pcs) / EUR Pallet',
        commercialTerms: 'DDP Incoterms / CE Certification',
      },
    },
    'velora-precision-slim': {
      tagline: 'Compact precision styler for fringes, short cuts, and roots',
      categoryLabel: 'VÉLORA Hair Straighteners',
      description:
        'Millimetric precision tool with 20mm slim plates. Reaches right down to the roots to tame unruly frizz, shape fringes, or sculpt tight curls effortlessly.',
      badgeLabel: 'Favorite',
      features: [
        'Ultra-slim lightweight body (only 280g) for complete control on short cuts',
        'Curved ergonomic edge makes root curls effortless',
        '0% APR financing in 3 installments of €51.67',
        'Plate lock and universal voltage for worldwide travel',
      ],
      techSpecs: {
        temperatura: '160°C - 220°C',
        tecnologia: 'Micro-Ceramic Slim Core',
        potencia: '40W · Universal Voltage',
        garantia: '2-year official warranty',
      },
    },
    'velora-wave-styler-leopard': {
      tagline: 'Professional triple-barrel ceramic waver with leopard-printed barrels',
      categoryLabel: 'VÉLORA Curlers & Wavers',
      description:
        'Our signature water-wave styler dressed with warm leopard-printed ceramic barrels. Creates deep, silky red-carpet waves with unmistakable feline elegance.',
      badgeLabel: 'Leopard Edition',
      features: [
        'Three 32mm tourmaline ceramic barrels with heat-resistant leopard finish',
        '0% APR financing available in 3 installments of €53.00',
        'Cool-touch insulated tips and built-in safety stand',
        'Voluptuous waves that last intact up to 48 hours',
      ],
      techSpecs: {
        temperatura: '150°C - 220°C (Digital control)',
        tecnologia: 'Triple Barrel Leopard Tourmaline',
        potencia: '85W · Instant PTC heating',
        garantia: '3-year official warranty',
      },
    },
    'velora-air-brush-leopard': {
      tagline: '4-in-1 oval volumizing hot air brush with leopard handle finish',
      categoryLabel: 'VÉLORA Electric Brushes',
      description:
        'Dries, volumizes, and smooths in a single tool. This special edition VÉLORA Air Brush combines an ergonomic leopard-patterned handle with ionic airflow for a frizz-free silky blowout.',
      badgeLabel: 'Leopard Edition',
      features: [
        'Ergonomic oval barrel with 360° airflow and soft mixed bristles',
        '0% APR financing available in 3 installments of €48.33',
        '1200W ionic airflow technology with 3 heat levels',
        'Soft-touch matte leopard handle',
      ],
      techSpecs: {
        potencia: '1200W high-performance motor',
        tecnologia: 'Leopard Ionic Airflow & Ceramic Core',
        temperatura: '3 speeds + cool shot button',
        garantia: '2-year official warranty',
      },
    },
    'velora-curl-luxe-leopard': {
      tagline: 'Bidirectional auto-curler with ceramic chamber and leopard accents',
      categoryLabel: 'VÉLORA Curlers & Wavers',
      description:
        'Symmetrical curls in 8 seconds without tangles. Special edition featuring leopard detailing on the anti-burn protective shell and golden tourmaline barrel.',
      badgeLabel: 'Leopard Edition',
      features: [
        'Automatic rotating chamber with leopard finish and magnetic closure',
        '0% APR financing available in 3 installments of €59.67',
        '4 acoustic timer presets (8s to 14s) for soft waves or defined curls',
        'Argan-infused surface protects natural radiance',
      ],
      techSpecs: {
        temperatura: '160°C - 210°C (4 levels)',
        tecnologia: 'Auto-Wrap Leopard Ceramic Chamber',
        potencia: '45W · Dual power / 360° swivel cord',
        garantia: '3-year official warranty',
      },
    },
    'velora-gloss-dryer': {
      tagline: 'High-speed professional hair dryer with sonic motor',
      categoryLabel: 'VÉLORA Pro Hair Dryers',
      description:
        'Compact power meets refined acoustic engineering. 110,000 rpm brushless digital motor with smart NTC sensor monitoring heat 100 times per second.',
      badgeLabel: 'Pro Choice',
      features: [
        '110,000 rpm brushless digital motor with hushed acoustics (< 68 dB)',
        '0% APR financing available in 3 installments of €73.00',
        'Emits 200 million negative ions for unprecedented shine',
        'Includes 2 magnetic nozzles and curl diffuser',
      ],
      techSpecs: {
        potencia: '1600W ultrasonic performance',
        tecnologia: 'Supersonic Brushless V9 & Smart NTC Sensor',
        temperatura: '4 heat levels + cool shot button',
        garantia: '3-year official warranty',
      },
    },
    'velora-smooth-brush': {
      tagline: 'Thermal straightening brush with high-density 3D ceramic bristles',
      categoryLabel: 'VÉLORA Electric Brushes',
      description:
        'The effortless way to smooth hair while keeping natural movement and body. 3D ceramic bristles warm every strand gently without flattening volume.',
      badgeLabel: 'Favorite',
      features: [
        'Keratin-infused thermal ceramic bristles',
        '0% APR financing available in 3 installments of €38.33',
        'Anti-scald outer tips for safe styling near the scalp',
        'LED display with 5 temperature presets',
      ],
      techSpecs: {
        temperatura: '150°C - 210°C',
        tecnologia: '3D Ceramic Heat Matrix',
        potencia: '50W · A+ energy efficiency',
        garantia: '2-year official warranty',
      },
    },
    'velora-leopard-scrunchies': {
      tagline: 'Duo of pure mulberry silk scrunchies in leopard print and burgundy velvet',
      categoryLabel: 'Headbands, Scrunchies & Clips',
      description:
        'The ultimate touch of sophistication to gather hair or craft sleek buns with zero friction. 100% 22-momme mulberry silk in golden leopard print and burgundy velvet.',
      badgeLabel: 'Leopard Edition',
      features: [
        '100% Grade-6A pure mulberry silk (22 momme) + Italian burgundy velvet',
        '0% financing in 3 payments of €13.00',
        'High-durability inner elastic that never pinches or pulls hair',
        'Presented in a rigid magnetic gift box',
      ],
      techSpecs: {
        material: '100% mulberry silk & high-density velvet',
        tecnologia: 'Zero Friction Anti-Breakage Silk Weave',
        garantia: 'VÉLORA artisanal warranty',
      },
    },
    'velora-classic-velvet-headband': {
      tagline: 'Classic padded headband in solid Italian burgundy velvet with champagne trim',
      categoryLabel: 'Headbands, Scrunchies & Clips',
      description:
        'Haute couture padded headband in pure solid burgundy velvet (no animal print), finished exclusively with champagne-gold piping. All-day comfort with zero pressure.',
      badgeLabel: 'Artisanal',
      features: [
        'Memory-Flex ergonomic frame that never pinches behind the ears',
        '0% financing in 3 payments of €14.00',
        'Noble burgundy velvet fabric with non-slip satin lining',
        'Timeless minimalist design suited to any occasion',
      ],
      techSpecs: {
        material: '100% cotton Italian velvet & flexible resin',
        tecnologia: 'Pressure-Free Comfort Fit Arch',
        garantia: 'VÉLORA quality guarantee',
      },
    },
    'velora-acetate-clawclips': {
      tagline: 'Set of 2 ergonomic styling claw clips in leopard Italian cellulose acetate',
      categoryLabel: 'Headbands, Scrunchies & Clips',
      description:
        'Two ergonomic claw clips crafted for effortless updos or half-up styles. Hand-polished plant-based acetate featuring lustrous amber and chocolate leopard patterning.',
      badgeLabel: 'Leopard Edition',
      features: [
        'Hand-polished botanical acetate with ultra-gloss mirror finish',
        '0% financing in 3 payments of €10.67',
        'Curved teeth hold securely without creasing hair',
        'Humidity-resistant champagne-gold reinforced spring',
      ],
      techSpecs: {
        material: 'Eco cellulose acetate & champagne gold alloy',
        tecnologia: 'High-Tension Double Spring Mechanism',
        garantia: 'VÉLORA durability warranty',
      },
    },
  },
  fr: {
    'velora-silk-pro': {
      tagline: 'Lisseur professionnel en titane poli et céramique ionique',
      categoryLabel: 'Lisseurs VÉLORA',
      description:
        'Le lisseur emblématique VÉLORA doté du capteur prédictif SmartHeat™ qui ajuste la température 250 fois par seconde. Obtenez un lissage miroir soyeux en un seul passage tout en scellant la cuticule.',
      badgeLabel: 'Best-seller',
      features: [
        'Plaques flottantes en titane à revêtement céramique ultra-doux',
        'Plage thermique de précision : 140°C à 230°C avec mémoire intelligente',
        'Financement disponible en 3 fois de 63,00 € sans frais',
        'Double générateur ionique de 10 millions d’ions/cm³ anti-frisottis',
      ],
      techSpecs: {
        temperatura: '140°C - 230°C (LED Numérique)',
        tecnologia: 'SmartHeat™ Sensor & Nano-Titanium',
        potencia: '55W · Tension Universelle 110-240V',
        garantia: '3 ans de garantie officielle',
      },
      b2bLogistics: {
        packaging: 'Carton master export (12 u.) / Palette EUR',
        commercialTerms: 'Incoterms DDP / Certification CE',
      },
    },
    'velora-silk-pro-leopard': {
      tagline: 'Lisseur professionnel en titane et coque stylisée imprimé léopard',
      categoryLabel: 'Lisseurs VÉLORA',
      description:
        'Édition signature VÉLORA avec coque ergonomique ornée d’un motif léopard chaleureux sur fond bordeaux. Plaques flottantes en titane poli glissant avec fluidité pour un fini miroir durable.',
      badgeLabel: 'Édition Léopard',
      features: [
        'Coque ergonomique haute résistance thermique au motif léopard noble',
        'Plaques céramiques en titane poli avec capteurs de chaleur constante',
        'Financement disponible en 3 fois de 69,67 € sans frais',
        'Pochette thermique de voyage assortie motif léopard incluse',
      ],
      techSpecs: {
        temperatura: '140°C - 235°C (Capteur infrarouge)',
        tecnologia: 'SmartHeat™ Leopard Matrix & Ultra-Glide Titanium',
        potencia: '60W · Cordon rotatif 360° renforcé',
        garantia: '3 ans de garantie officielle',
      },
      b2bLogistics: {
        packaging: 'Carton master export (10 u.) / Palette EUR',
        commercialTerms: 'Incoterms DDP / Certification CE',
      },
    },
    'velora-titanium-wide': {
      tagline: 'Lisseur professionnel plaques larges pour cheveux longs, bouclés ou épais',
      categoryLabel: 'Lisseurs VÉLORA',
      description:
        'Conçu spécialement pour les chevelures denses ou très bouclées. Ses plaques extra-larges de 45 mm couvrent deux fois plus de surface par passage, divisant le temps de lissage par deux sans dessécher les pointes.',
      badgeLabel: 'Nouveau',
      features: [
        'Plaques larges de 45 mm en or champagne pour une couverture maximale',
        'Idéal pour cheveux bouclés, épais, afro ou très longs',
        'Financement en 3 fois de 65,00 € sans frais',
        'Chaleur infrarouge préservant l’hydratation au cœur de la fibre',
      ],
      techSpecs: {
        temperatura: '150°C - 230°C (6 réglages numériques)',
        tecnologia: 'Dual Heat Wide Titanium & Moisture Lock',
        potencia: '70W · Chauffe ultra-rapide en 15s',
        garantia: '3 ans de garantie officielle',
      },
      b2bLogistics: {
        packaging: 'Carton master export (12 u.) / Palette EUR',
        commercialTerms: 'Incoterms DDP / Certification CE',
      },
    },
    'velora-precision-slim': {
      tagline: 'Lisseur compact de précision pour franges, coupes courtes et racines',
      categoryLabel: 'Lisseurs VÉLORA',
      description:
        'Outil de précision millimétrique avec plaques de 20 mm. Permet d’atteindre la racine pour éliminer les frisottis rebelles, coiffer les franges ou sculpter des boucles serrées.',
      badgeLabel: 'Favori',
      features: [
        'Corps ultra-fin et léger (280g seulement) pour un contrôle total sur coupes courtes',
        'Bords arrondis ergonomiques facilitant les boucles dès la racine',
        'Financement en 3 fois de 51,67 € sans frais',
        'Verrouillage des plaques et tension universelle pour voyager',
      ],
      techSpecs: {
        temperatura: '160°C - 220°C',
        tecnologia: 'Micro-Ceramic Slim Core',
        potencia: '40W · Tension Universelle',
        garantia: '2 ans de garantie officielle',
      },
    },
    'velora-wave-styler-leopard': {
      tagline: 'Onduleur professionnel triple cylindre céramique imprimé léopard',
      categoryLabel: 'Boucleurs & Onduleurs VÉLORA',
      description:
        'Notre onduleur vagues à l’eau habillé de cylindres céramiques à motif léopard chaleureux. Crée des ondulations profondes et soyeuses dignes d’un tapis rouge.',
      badgeLabel: 'Édition Léopard',
      features: [
        'Trois cylindres de 32 mm en céramique tourmaline au motif léopard thermorésistant',
        'Financement disponible en 3 fois de 53,00 € sans frais',
        'Embouts isolés froids et support de sécurité intégré',
        'Ondulations voluptueuses tenant jusqu’à 48 heures',
      ],
      techSpecs: {
        temperatura: '150°C - 220°C (Contrôle numérique)',
        tecnologia: 'Triple Barrel Leopard Tourmaline',
        potencia: '85W · Chauffe PTC instantanée',
        garantia: '3 ans de garantie officielle',
      },
    },
    'velora-air-brush-leopard': {
      tagline: 'Brosse soufflante ovale volumisante 4-en-1 finition léopard',
      categoryLabel: 'Brosses électriques VÉLORA',
      description:
        'Sèche, donne du volume et lisse en un seul geste. Cette édition spéciale VÉLORA Air Brush associe un manche ergonomique motif léopard et un flux d’air ionique anti-frisottis.',
      badgeLabel: 'Édition Léopard',
      features: [
        'Tête ovale ergonomique à flux d’air 360° et picots mixtes souples',
        'Financement disponible en 3 fois de 48,33 € sans frais',
        'Technologie flux d’air ionique 1200W à 3 niveaux thermiques',
        'Manche doux au toucher finition léopard mate',
      ],
      techSpecs: {
        potencia: 'Moteur haute performance 1200W',
        tecnologia: 'Leopard Ionic Airflow & Ceramic Core',
        temperatura: '3 vitesses et touche air froid',
        garantia: '2 ans de garantie officielle',
      },
    },
    'velora-curl-luxe-leopard': {
      tagline: 'Boucleur automatique bidirectionnel à chambre céramique et détails léopard',
      categoryLabel: 'Boucleurs & Onduleurs VÉLORA',
      description:
        'Des boucles symétriques en 8 secondes sans nœuds. Édition spéciale ornée de finitions léopard sur la coque anti-brûlure et d’un cylindre en tourmaline dorée.',
      badgeLabel: 'Édition Léopard',
      features: [
        'Chambre rotative automatique finition léopard avec fermeture magnétique',
        'Financement disponible en 3 fois de 59,67 € sans frais',
        '4 minuteries acoustiques (8s à 14s) pour boucles souples ou sculptées',
        'Infusion d’argan protégeant l’éclat naturel',
      ],
      techSpecs: {
        temperatura: '160°C - 210°C (4 niveaux)',
        tecnologia: 'Auto-Wrap Leopard Ceramic Chamber',
        potencia: '45W · Batterie / Cordon rotatif 360°',
        garantia: '3 ans de garantie officielle',
      },
    },
    'velora-gloss-dryer': {
      tagline: 'Sèche-cheveux professionnel haute vitesse à moteur sonique',
      categoryLabel: 'Sèche-cheveux professionnels VÉLORA',
      description:
        'Puissance compacte et ingénierie acoustique raffinée. Moteur numérique brushless 110 000 tr/min avec capteur NTC mesurant la chaleur 100 fois par seconde.',
      badgeLabel: 'Pro Choice',
      features: [
        'Moteur numérique brushless 110 000 tr/min à acoustique atténuée (< 68 dB)',
        'Financement disponible en 3 fois de 73,00 € sans frais',
        'Émission de 200 millions d’ions négatifs pour une brillance inégalée',
        'Livré avec 2 embouts magnétiques et un diffuseur de boucles',
      ],
      techSpecs: {
        potencia: '1600W haute performance ultrasonique',
        tecnologia: 'Supersonic Brushless V9 & Smart NTC Sensor',
        temperatura: '4 températures + touche air froid',
        garantia: '3 ans de garantie officielle',
      },
    },
    'velora-smooth-brush': {
      tagline: 'Brosse lissante thermique à picots céramiques 3D haute densité',
      categoryLabel: 'Brosses électriques VÉLORA',
      description:
        'La solution rapide pour lisser la chevelure tout en préservant son mouvement et son volume naturel. Picots céramiques 3D chauffant chaque mèche en douceur.',
      badgeLabel: 'Favori',
      features: [
        'Picots céramiques thermiques infusés à la kératine',
        'Financement disponible en 3 fois de 38,33 € sans frais',
        'Picots extérieurs anti-brûlure pour coiffer près du cuir chevelu',
        'Écran LED à 5 niveaux de température',
      ],
      techSpecs: {
        temperatura: '150°C - 210°C',
        tecnologia: '3D Ceramic Heat Matrix',
        potencia: '50W · Efficacité énergétique A+',
        garantia: '2 ans de garantie officielle',
      },
    },
    'velora-leopard-scrunchies': {
      tagline: 'Duo de chouchous en soie pure de mûrier imprimé léopard et velours',
      categoryLabel: 'Serre-têtes, chouchous & pinces VÉLORA',
      description:
        'La touche finale de sophistication pour attacher vos cheveux sans friction. 100% soie de mûrier 22 mommes imprimé léopard doré et velours bordeaux.',
      badgeLabel: 'Édition Léopard',
      features: [
        '100% soie de mûrier grade 6A (22 mommes) + velours bordeaux italien',
        'Financement en 3 fois de 13,00 €',
        'Élastique intérieur haute tenue qui ne pince ni ne casse les cheveux',
        'Présenté dans un coffret cadeau rigide à fermeture magnétique',
      ],
      techSpecs: {
        material: 'Soie de mûrier 100% & velours haute densité',
        tecnologia: 'Zero Friction Anti-Breakage Silk Weave',
        garantia: 'Garantie artisanale VÉLORA',
      },
    },
    'velora-classic-velvet-headband': {
      tagline: 'Serre-tête matelassé classique en velours bordeaux italien uni passepoil doré',
      categoryLabel: 'Serre-têtes, chouchous & pinces VÉLORA',
      description:
        'Serre-tête matelassé haute couture en velours bordeaux uni (sans imprimé animal), souligné d’un liseré fil or champagne. Confort absolu sans pression.',
      badgeLabel: 'Artisanal',
      features: [
        'Armature ergonomique Memory-Flex sans pression derrière les oreilles',
        'Financement en 3 fois de 14,00 €',
        'Velours bordeaux noble avec doublure intérieure en satin antidérapant',
        'Design minimaliste intemporel adapté à chaque occasion',
      ],
      techSpecs: {
        material: 'Velours italien 100% coton & résine souple',
        tecnologia: 'Pressure-Free Comfort Fit Arch',
        garantia: 'Garantie qualité VÉLORA',
      },
    },
    'velora-acetate-clawclips': {
      tagline: 'Lot de 2 pinces ergonomiques en acétate italien motif léopard',
      categoryLabel: 'Serre-têtes, chouchous & pinces VÉLORA',
      description:
        'Deux pinces ergonomiques pour chignons fluides ou demi-attaches. Façonnées en acétate végétal poli à la main au motif léopard ambre et chocolat.',
      badgeLabel: 'Édition Léopard',
      features: [
        'Acétate végétal poli à la main au fini miroir ultra-brillant',
        'Financement en 3 fois de 10,67 €',
        'Dents galbées assurant un maintien ferme sans marquer le cheveu',
        'Ressort renforcé or champagne résistant à l’humidité',
      ],
      techSpecs: {
        material: 'Acétate de cellulose écologique & or champagne',
        tecnologia: 'High-Tension Double Spring Mechanism',
        garantia: 'Garantie durabilité VÉLORA',
      },
    },
  },
};

export function getLocalizedCategories(lang: Language): CategoryCard[] {
  if (lang === 'ca') return categoriesData;
  const overrides = categoryOverrides[lang];
  return categoriesData.map((cat) => {
    const ov = overrides[cat.id];
    return ov ? { ...cat, title: ov.title, subtitle: ov.subtitle } : cat;
  });
}

export interface LocalizedProduct extends Product {
  displayBadge?: string;
}

export function getLocalizedProduct(product: Product, lang: Language): LocalizedProduct {
  if (lang === 'ca') {
    return { ...product, displayBadge: product.badge };
  }
  const ov = productOverrides[lang]?.[product.id];
  if (!ov) {
    return { ...product, displayBadge: product.badge };
  }
  return {
    ...product,
    tagline: ov.tagline,
    categoryLabel: ov.categoryLabel,
    description: ov.description,
    displayBadge: ov.badgeLabel ?? product.badge,
    features: ov.features,
    techSpecs: ov.techSpecs,
    b2bLogistics: product.b2bLogistics && ov.b2bLogistics
      ? {
          ...product.b2bLogistics,
          packaging: ov.b2bLogistics.packaging,
          commercialTerms: ov.b2bLogistics.commercialTerms,
        }
      : product.b2bLogistics,
  };
}

export function getLocalizedProducts(lang: Language): LocalizedProduct[] {
  return productsData.map((p) => getLocalizedProduct(p, lang));
}
