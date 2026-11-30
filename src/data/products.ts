import { Product, CategoryCard } from '../types';

export const categoriesData: CategoryCard[] = [
  {
    id: 'planxes',
    title: 'Planxes de cabell VÉLORA',
    subtitle: 'Gamma completa: Clàssica, Lleopard Gold, Plaques Amples 45mm i Precisió',
    image: '/src/assets/images/product_wide_styler_1793818866914.jpg',
    count: 4
  },
  {
    id: 'leopard-tools',
    title: 'Campanya Leopard Power Tools',
    subtitle: 'Planxes, onduladores, raspalls i rissadors amb estampat exclusiu de lleopard',
    image: '/src/assets/images/product_leopard_styler_1793818307007.jpg',
    count: 4,
    isLeopardExclusive: true
  },
  {
    id: 'rissadors',
    title: 'Rissadors i onduladors VÉLORA',
    subtitle: 'Ones de passarel·la i rissos definits amb tecnologia antiquemades',
    image: '/src/assets/images/velora_cat_curler_1793816721260.jpg',
    count: 3
  },
  {
    id: 'raspalls',
    title: 'Raspalls elèctrics VÉLORA',
    subtitle: 'Volum i allisat sedós amb flux d’aire iònic i edició lleopard',
    image: '/src/assets/images/product_leopard_brush_1793818867308.jpg',
    count: 3
  },
  {
    id: 'assecadors',
    title: 'Assecadors professionals VÉLORA',
    subtitle: 'Motors digitals supersònics d’assecat ultraràpid sense dany tèrmic',
    image: '/src/assets/images/velora_cat_hair_dryer_1793816734118.jpg',
    count: 1
  },
  {
    id: 'accessoris',
    title: 'Diademes, moños i pinces VÉLORA',
    subtitle: 'Vellut clàssic noble, coleteros de seda de morera i pinces d’acetat de lleopard',
    image: '/src/assets/images/velora_cat_accessories_1793817470884.jpg',
    count: 3
  }
];

export const productsData: Product[] = [
  // PLANXES VÉLORA (VARIETAT AMPLIADA)
  {
    id: 'velora-silk-pro',
    name: 'VÉLORA Silk Pro',
    tagline: 'Planxa professional de titani polit i ceràmica iònica',
    category: 'planxes',
    categoryLabel: 'Planxes de cabell VÉLORA',
    price: 189,
    originalPrice: 220,
    image: '/src/assets/images/velora_cat_straightener_1793816720767.jpg',
    description: 'La planxa insígnia VÉLORA amb sensor predictiu SmartHeat™ que ajusta la temperatura 250 vegades per segon. Aconsegueix un allisat vidre ultra-sedós en una sola passada, segellant la cutícula capil·lar amb acabat burdeus i or xampany.',
    badge: 'Més venut',
    features: [
      'Plaques flotants de titani i recobriment ceràmic ultra-suau',
      'Rang tèrmic de precisió: 140°C a 230°C amb memòria intel·ligent',
      'Finançament disponible en 3 quotes de 63,00 € sense interessos',
      'Generador iònic dual de 10 milions d’ions/cm³ anti-frizz'
    ],
    techSpecs: {
      temperatura: '140°C - 230°C (Digital LED)',
      tecnologia: 'SmartHeat™ Sensor & Nano-Titanium',
      potencia: '55W · Voltatge Universal 110-240V',
      garantia: '3 anys de garantia oficial'
    },
    b2bLogistics: {
      reference: 'VLR-001',
      taricCode: '8516.32.00',
      packaging: 'Caixa master exportació (12 ut.) / Palet EUR',
      commercialTerms: 'Incoterms DDP / Certificació CE'
    }
  },
  {
    id: 'velora-silk-pro-leopard',
    name: 'VÉLORA Silk Pro — Leopard Edition',
    tagline: 'Planxa professional de titani i carpassa estilitzada amb estampat de lleopard',
    category: 'planxes',
    categoryLabel: 'Planxes de cabell VÉLORA',
    price: 209,
    originalPrice: 245,
    image: '/src/assets/images/product_leopard_styler_1793818307007.jpg',
    description: 'Edició de disseny VÉLORA amb carpassa ergonòmica decorada amb un subtil patró de lleopard càlid sobre fons burdeus. Plaques flotants de titani polit que llisquen suaument sobre cada bri per a un allisat de mirall durador.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      'Carpassa ergonòmica d’alta resistència tèrmica amb patró de lleopard noble',
      'Plaques ceràmiques de titani polit amb sensors de temperatura constant',
      'Finançament disponible en 3 quotes de 69,67 € sense interessos',
      'Inclou estoig tèrmic de viatge a joc amb patró de lleopard'
    ],
    techSpecs: {
      temperatura: '140°C - 235°C (Sensor d’infrarojos)',
      tecnologia: 'SmartHeat™ Leopard Matrix & Ultra-Glide Titanium',
      potencia: '60W · Cable giratori 360° reforçat',
      garantia: '3 anys de garantia oficial'
    },
    b2bLogistics: {
      reference: 'VLR-002',
      taricCode: '8516.32.00',
      packaging: 'Caixa master exportació (10 ut.) / Palet EUR',
      commercialTerms: 'Incoterms DDP / Certificació CE'
    }
  },
  {
    id: 'velora-titanium-wide',
    name: 'VÉLORA Titanium Wide Styler 45mm',
    tagline: 'Planxa professional de plaques amples per a cabells llargs, arrissats o rebels',
    category: 'planxes',
    categoryLabel: 'Planxes de cabell VÉLORA',
    price: 195,
    originalPrice: 225,
    image: '/src/assets/images/product_wide_styler_1793818866914.jpg',
    description: 'Dissenyada expressament per a qui té molt de cabell o rissos densos. Les seves plaques extra-amples de 45 mm cobreixen el doble de superfície en cada passada, reduint el temps d’allisat a la meitat sense ressecar les puntes.',
    badge: 'Nou',
    features: [
      'Plaques amples de 45 mm en or xampany per a màxima cobertura',
      'Ideal per a cabells arrissats, gruixuts, afro o extrallargs',
      'Finançament en 3 terminis de 65,00 € sense interessos',
      'Calor infraroja que penetra l’escorça conservant la hidratació'
    ],
    techSpecs: {
      temperatura: '150°C - 230°C (6 ajustos digitals)',
      tecnologia: 'Dual Heat Wide Titanium & Moisture Lock',
      potencia: '70W · Escalfament ultraràpid en 15s',
      garantia: '3 anys de garantia oficial'
    },
    b2bLogistics: {
      reference: 'VLR-003',
      taricCode: '8516.32.00',
      packaging: 'Caixa master exportació (12 ut.) / Palet EUR',
      commercialTerms: 'Incoterms DDP / Certificació CE'
    }
  },
  {
    id: 'velora-precision-slim',
    name: 'VÉLORA Slim Precision Styler 20mm',
    tagline: 'Planxa compacta de precisió per a serrells, cabells curts i arrels',
    category: 'planxes',
    categoryLabel: 'Planxes de cabell VÉLORA',
    price: 155,
    image: '/src/assets/images/velora_cat_straightener_1793816720767.jpg',
    description: 'Eina de precisió mil·limètrica amb plaques de 20 mm. Permet arribar directament a la mateixa arrel per eliminar encrespaments rebels, donar forma a serrells o esculpir bucles compactes.',
    badge: 'Favorit',
    features: [
      'Cos ultra-estret i lleuger (només 280g) per a control total en talls curts',
      'Bord corbat ergonòmic que facilita fer rissos des de la base',
      'Finançament en 3 terminis de 51,67 € sense interessos',
      'Bloqueig de plaques i voltatge universal per viatjar a qualsevol país'
    ],
    techSpecs: {
      temperatura: '160°C - 220°C',
      tecnologia: 'Micro-Ceramic Slim Core',
      potencia: '40W · Voltatge Universal',
      garantia: '2 anys de garantia oficial'
    }
  },

  // EINES TÈRMIQUES CAMPANYA LEOPARD
  {
    id: 'velora-wave-styler-leopard',
    name: 'VÉLORA Wave Styler — Leopard Edition',
    tagline: 'Onduladora professional de triple cilindre ceràmic amb estampat de lleopard',
    category: 'rissadors',
    categoryLabel: 'Rissadors i onduladors VÉLORA',
    price: 159,
    originalPrice: 185,
    image: '/src/assets/images/product_leopard_waver_1793818866376.jpg',
    description: 'La nostra onduladora d’ones a l’aigua vestida amb cilindres ceràmics estampats en patró de lleopard càlid. Crea ones profundes i sedoses d’estil catifa vermella amb un disseny felí inigualable.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      'Tres cilindres de 32 mm amb ceràmica de turmalina i motiu de lleopard resistent a la calor',
      'Finançament disponible en 3 quotes de 53,00 € sense interessos',
      'Puntes aïllades fredes i suport de seguretat incorporat',
      'Ones voluptuoses que duren intactes fins a 48 hores'
    ],
    techSpecs: {
      temperatura: '150°C - 220°C (Control digital)',
      tecnologia: 'Triple Barrel Leopard Tourmaline',
      potencia: '85W · Escalfament PTC instantani',
      garantia: '3 anys de garantia oficial'
    }
  },
  {
    id: 'velora-air-brush-leopard',
    name: 'VÉLORA Air Brush — Leopard Edition',
    tagline: 'Raspall assecador voluminitzador ovalat 4 en 1 amb acabat de lleopard',
    category: 'raspalls',
    categoryLabel: 'Raspalls elèctrics VÉLORA',
    price: 145,
    originalPrice: 170,
    image: '/src/assets/images/product_leopard_brush_1793818867308.jpg',
    description: 'Asseca, dóna volum i allisa amb una sola eina. Aquesta edició especial de l’Air Brush VÉLORA incorpora mànec ergonòmic amb patró de lleopard i tecnologia de flux d’aire iònic per a un acabat sedós sense encrespament.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      'Capçal ovalat ergonòmic amb flux d’aire 360° i pues mixtes suaus',
      'Finançament disponible en 3 quotes de 48,33 € sense interessos',
      'Tecnologia de flux d’aire iònic de 1200W amb 3 nivells tèrmics',
      'Mànec de tacte suau amb acabat mat de lleopard'
    ],
    techSpecs: {
      potencia: '1200W motor d’alt rendiment',
      tecnologia: 'Leopard Ionic Airflow & Ceramic Core',
      temperatura: '3 velocitats i cop d’aire fred',
      garantia: '2 anys de garantia oficial'
    }
  },
  {
    id: 'velora-curl-luxe-leopard',
    name: 'VÉLORA Curl Luxe — Leopard Edition',
    tagline: 'Rissador automàtic bidireccional amb cambra ceràmica i detalls de lleopard',
    category: 'rissadors',
    categoryLabel: 'Rissadors i onduladors VÉLORA',
    price: 179,
    originalPrice: 210,
    image: '/src/assets/images/velora_cat_curler_1793816721260.jpg',
    description: 'Rissos simètrics en 8 segons sense enredades. Edició especial amb acabats de lleopard en la carcassa protectora antiquemades i barril de turmalina daurada.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      'Càmera giratòria automàtica amb acabat de lleopard i tancament magnètic',
      'Finançament disponible en 3 quotes de 59,67 € sense interessos',
      '4 ajustos de temps acústic (8s a 14s) per a rissos suaus o molt definits',
      'Infusió d’argan que protegeix la brillantor natural'
    ],
    techSpecs: {
      temperatura: '160°C - 210°C (4 nivells)',
      tecnologia: 'Auto-Wrap Leopard Ceramic Chamber',
      potencia: '45W · Bateria / Cable giratori 360°',
      garantia: '3 anys de garantia oficial'
    }
  },

  // RESTA D'EINES CLÀSSIQUES
  {
    id: 'velora-gloss-dryer',
    name: 'VÉLORA Gloss Dryer',
    tagline: 'Assecador professional d’alta velocitat amb motor sònic',
    category: 'assecadors',
    categoryLabel: 'Assecadors professionals VÉLORA',
    price: 219,
    originalPrice: 250,
    image: '/src/assets/images/velora_cat_hair_dryer_1793816734118.jpg',
    description: 'Potència compacta i enginyeria acústica refinada. Motor digital brushless de 110.000 rpm amb sensor NTC intel·ligent que mesura la calor 100 vegades per segon.',
    badge: 'Pro Choice',
    features: [
      'Motor digital brushless de 110.000 rpm amb so amortit (< 68 dB)',
      'Finançament disponible en 3 quotes de 73,00 € sense interessos',
      'Emissió de 200 milions d’ions negatius per a una brillantor sense precedents',
      'Inclou 2 broquets magnètics i difusor de rissos'
    ],
    techSpecs: {
      potencia: '1600W de rendiment ultrasònic',
      tecnologia: 'Supersonic Brushless V9 & Smart NTC Sensor',
      temperatura: '4 temperatures + botó d’aire fred',
      garantia: '3 anys de garantia oficial'
    }
  },
  {
    id: 'velora-smooth-brush',
    name: 'VÉLORA Smooth Brush',
    tagline: 'Raspall allisador tèrmic amb pues 3D d’alta densitat',
    category: 'raspalls',
    categoryLabel: 'Raspalls elèctrics VÉLORA',
    price: 115,
    image: '/src/assets/images/velora_cat_hot_brush_1793816721177.jpg',
    description: 'La solució ràpida per a allisar el cabell conservant el seu moviment i volum natural. Pues ceràmiques 3D que escalfen cada bri suaument.',
    badge: 'Favorit',
    features: [
      'Pues ceràmiques tèrmiques recobertes amb infusió de queratina',
      'Finançament disponible en 3 quotes de 38,33 € sense interessos',
      'Pues exteriors antiquemades per a ús segur prop del cuir cabellut',
      'Pantalla LED amb 5 ajustos de temperatura'
    ],
    techSpecs: {
      temperatura: '150°C - 210°C',
      tecnologia: '3D Ceramic Heat Matrix',
      potencia: '50W · Eficiència energètica A+',
      garantia: '2 anys de garantia oficial'
    }
  },

  // ACCESSORIS
  {
    id: 'velora-leopard-scrunchies',
    name: 'VÉLORA Leopard Silk Scrunchies Duo',
    tagline: 'Duet de coleteros / moños de seda pura de morera amb estampat de lleopard i vellut',
    category: 'accessoris',
    categoryLabel: 'Diademes, moños i pinces VÉLORA',
    price: 39,
    originalPrice: 48,
    image: '/src/assets/images/velora_scrunchie_leopard_1793817471576.jpg',
    description: 'El toc de sofisticació definitiu per recollir el cabell o fer moños elegants sense fricció. 100% seda de morera de 22 mommes amb estampat de lleopard daurat i vellut burdeus.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      '100% Seda de morera pura de grau 6A (22 mommes) + vellut burdeus italià',
      'Finançament en 3 quotes de 13,00 €',
      'Elàstic interior d’alta durabilitat que no pessiga ni arrenca el cabell',
      'Presentat en estoig rígid de regal amb tancament magnètic'
    ],
    techSpecs: {
      material: 'Seda de morera 100% & vellut d’alta densitat',
      tecnologia: 'Zero Friction Anti-Breakage Silk Weave',
      garantia: 'Garantia artesanal VÉLORA'
    }
  },
  {
    id: 'velora-classic-velvet-headband',
    name: 'VÉLORA Royal Velvet Headband',
    tagline: 'Diadema encoixinada clàssica de vellut burdeus italià llis amb rivetejat daurat',
    category: 'accessoris',
    categoryLabel: 'Diademes, moños i pinces VÉLORA',
    price: 42,
    image: '/src/assets/images/velora_headband_velvet_1793817472942.jpg',
    description: 'Diadema encoixinada d’alta costura en vellut burdeus pur i llis (sense estampat animal), adornada exclusivament amb rivets en fil d’or xampany. Comoditat absoluta sense pressió.',
    badge: 'Artesanal',
    hasLeopardAccent: false,
    features: [
      'Estructura ergonòmica Memory-Flex que no prem darrere les orelles',
      'Finançament en 3 quotes de 14,00 €',
      'Teixit de vellut burdeus noble amb folre interior de setí antilliscant',
      'Disseny minimalista atemporal ideal per a qualsevol ocasió'
    ],
    techSpecs: {
      material: 'Vellut italià 100% cotó & resina flexible',
      tecnologia: 'Pressure-Free Comfort Fit Arch',
      garantia: 'Garantia de qualitat VÉLORA'
    }
  },
  {
    id: 'velora-acetate-clawclips',
    name: 'VÉLORA Leopard Acetate Claw Clips',
    tagline: 'Set de 2 pinces ergonòmiques de pentinat en acetat italià amb estampat de lleopard',
    category: 'accessoris',
    categoryLabel: 'Diademes, moños i pinces VÉLORA',
    price: 32,
    image: '/src/assets/images/velora_clawclip_leopard_1793817473092.jpg',
    description: 'Dues pinces ergonòmiques per recollir moños desitjats o semi-recollits. Elaborades en acetat vegetal polit a mà amb motiu de lleopard brillant en ambre i xocolata.',
    badge: 'Edició Lleopard',
    hasLeopardAccent: true,
    features: [
      'Acetat vegetal polit a mà amb acabat de mirall ultra-brillant',
      'Finançament en 3 quotes de 10,67 €',
      'Dents corbades que subjecten sense marcar el cabell',
      'Molla reforçada en or xampany resistent a la humitat'
    ],
    techSpecs: {
      material: 'Acetat de cel·lulosa ecològic & or xampany',
      tecnologia: 'High-Tension Double Spring Mechanism',
      garantia: 'Garantia de durabilitat VÉLORA'
    }
  }
];
