export type PageRoute =
  | '/'
  | '/about'
  | '/services'
  | '/products'
  | '/projects'
  | '/approach'
  | '/contact'
  | '/privacy';

export interface RouteMeta {
  title: string;
  description: string;
}

export const ROUTE_META: Record<PageRoute, RouteMeta> = {
  '/': {
    title: 'Agronesia Multi Trading | Integrated Agribusiness',
    description:
      'Agronesia Multi Trading connects agricultural production, product development, practical farming solutions, and market opportunities.',
  },
  '/about': {
    title: 'About Agronesia Multi Trading | Our Company',
    description:
      'Learn about Agronesia Multi Trading in Semarang, Indonesia — our story, vision, mission, and integrated approach across the agribusiness value chain.',
  },
  '/services': {
    title: 'Our Services — Nursery, Contract Farming & Trading | Agronesia',
    description:
      'Explore our five core services: Nursery with Soilblock System, Contract Farming, Trading Commodity, Frozen Commodity (In Development), and Research and Development.',
  },
  '/products': {
    title: 'Soilblock Growing Media & Production Systems | Agronesia Multi Trading',
    description:
      'Explore Soilblock Growing Media, Soilblock Production Machine, Fresh Agricultural Produce, and products in development.',
  },
  '/projects': {
    title: 'Agricultural Projects & Portfolio | Agronesia Multi Trading',
    description:
      'Selected documented work across fresh produce export logistics, highland horticulture cultivation, and Soilblock development.',
  },
  '/approach': {
    title: 'Our Approach — How We Work | Agronesia Multi Trading',
    description:
      'How Agronesia works from understanding field conditions and developing practical solutions to connecting supply chains.',
  },
  '/contact': {
    title: 'Contact Agronesia Multi Trading | Semarang, Indonesia',
    description:
      'Connect with Agronesia Multi Trading (The Miles, Mijen, Semarang) for product inquiries, trading, contract farming, or partnerships.',
  },
  '/privacy': {
    title: 'Privacy Policy & Inquiry Governance | Agronesia Multi Trading',
    description:
      'How Agronesia Multi Trading handles business inquiry contact submissions and information governance.',
  },
};

export interface ServicePillar {
  id:
    | 'nursery-soilblock'
    | 'contract-farming'
    | 'trading-commodity'
    | 'frozen-commodity'
    | 'research-development';
  number: string;
  title: string;
  introLine: string;
  shortDesc: string;
  fullDesc: string;
  ctaHome: string;
  ctaService: string;
  status?: 'IN DEVELOPMENT';
  cardSurface: string;
  image?: string;
  imageAlt: string;
  focusPoints: string[];
  inquiryCategory: 'Trading' | 'Product' | 'Project' | 'Partnership';
}

export const SERVICE_PILLARS: ServicePillar[] = [
  {
    id: 'nursery-soilblock',
    number: '01',
    title: 'Nursery with Soilblock System',
    introLine: 'Structured seedling propagation without polybags.',
    shortDesc:
      'Providing nursery solutions using the Soilblock growing media system to support seedling production and more organized nursery operations.',
    fullDesc:
      'We provide practical nursery solutions built around the Soilblock compressed growing media system. By replacing conventional polybags with uniform compressed blocks, nurseries and growers achieve cleaner handling, structured tray layouts, and organized seedling preparation.',
    ctaHome: 'Explore Nursery System',
    ctaService: 'Discuss Nursery Service',
    cardSurface: '#e6ecd5', // Sage Card
    image: '/images/agronesia/soilblock-product.png',
    imageAlt:
      'Compressed Soilblock growing media tray supporting organized seedling and nursery operations',
    focusPoints: [
      'Soilblock growing media deployment (3 × 3 cm & 4 × 4 cm focus)',
      'Seedling preparation and organized nursery bench workflows',
      'Reduced plastic sleeve usage compared to polybag nurseries',
      'Alignment with modular Soilblock moulding equipment',
    ],
    inquiryCategory: 'Product',
  },
  {
    id: 'contract-farming',
    number: '02',
    title: 'Contract Farming',
    introLine: 'Aligning growers, field planning, and buyer demand.',
    shortDesc:
      'Developing agricultural partnerships through contract farming arrangements, connecting production planning, farmers, and market requirements.',
    fullDesc:
      'Our contract farming initiatives establish clear, collaborative partnerships with growers. We connect planting schedules, field-level cultivation guidance, and post-harvest quality expectations directly with real commercial market demand.',
    ctaHome: 'Explore Contract Farming',
    ctaService: 'Discuss Partnership',
    cardSurface: '#fceace', // Peach Card
    image: '/images/agronesia/agronesia-plantation.jpg',
    imageAlt:
      'Agronesia field representative working alongside highland vegetable growers in Indonesia',
    focusPoints: [
      'Structured cultivation partnerships with partner farmers',
      'Synchronized planting and harvest planning against demand',
      'Field-level crop readiness checks and sorting standards',
      'Transparent grower-to-market commercial arrangements',
    ],
    inquiryCategory: 'Partnership',
  },
  {
    id: 'trading-commodity',
    number: '03',
    title: 'Trading Commodity',
    introLine: 'Connecting producers with domestic and international buyers.',
    shortDesc:
      'Trading selected agricultural commodities and connecting agricultural producers with domestic and international market opportunities.',
    fullDesc:
      'Our commodity trading activities focus on sourcing selected fresh agricultural produce and coordinating reliable supply relationships for domestic and international markets, with disciplined attention to grading, packing, and cold-chain logistics.',
    ctaHome: 'Explore Trading',
    ctaService: 'Discuss Commodity Trade',
    cardSurface: '#b2cee7', // Sky Card
    image: '/images/agronesia/agronesia-export-logistics.png',
    imageAlt:
      'Refrigerated export containers and forklift loading fresh agricultural commodities',
    focusPoints: [
      'Selected fresh horticultural commodities (including cabbage, napa cabbage, asparagus)',
      'Grading, ventilated crate packing, and quarantine readiness',
      'Cold-chain staging and refrigerated container dispatch',
      'Domestic and regional Asian market supply coordination',
    ],
    inquiryCategory: 'Trading',
  },
  {
    id: 'frozen-commodity',
    number: '04',
    title: 'Frozen Commodity',
    introLine: 'Post-harvest processing and value-added development.',
    shortDesc:
      'Developing frozen agricultural commodity opportunities through post-harvest processing and value-added product development.',
    fullDesc:
      'Agronesia is exploring opportunities in frozen agricultural commodities as part of our post-harvest value creation roadmap. Our current focus evaluates processing workflows, cold-storage handling standards, and selected commodity formats prior to commercial launch.',
    ctaHome: 'View Development Scope',
    ctaService: 'Discuss Development',
    status: 'IN DEVELOPMENT',
    cardSurface: '#ffffff', // Pure White
    image: '/images/agronesia/agronesia-packing-facility.png',
    imageAlt:
      'Cold storage facility and sorted agricultural crates supporting post-harvest cold-chain development',
    focusPoints: [
      'Evaluation of selected horticultural commodities for freezing',
      'Post-harvest handling and cold-chain quality preservation',
      'Value-added preparation aligned with future buyer requirements',
      'Currently in development — commercial availability pending verification',
    ],
    inquiryCategory: 'Partnership',
  },
  {
    id: 'research-development',
    number: '05',
    title: 'Research and Development',
    introLine: 'Practical innovation for production methods and ag-tech.',
    shortDesc:
      'Exploring, researching, and developing practical agricultural products, production methods, and technology-based solutions to support agricultural innovation.',
    fullDesc:
      'Through Research and Development, we evaluate and refine growing media formulations, modular nursery machinery, protected greenhouse setups, irrigation, fertigation, and environmental monitoring systems matched to real operating conditions.',
    ctaHome: 'Explore R&D Focus',
    ctaService: 'Discuss R&D Collaboration',
    cardSurface: '#eaf1f7', // Ice Blue
    imageAlt:
      'Architectural schematic of greenhouse climate monitoring, fertigation dosing, and drip irrigation systems',
    focusPoints: [
      'Soilblock media refinement and modular machine workflows',
      'Greenhouse, irrigation, and fertigation system exploration',
      'Site-matched environmental monitoring and process control',
      'Applied field trials with growers and technical partners',
    ],
    inquiryCategory: 'Project',
  },
];

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export const APPROACH_STEPS: ApproachStep[] = [
  {
    number: '01',
    title: 'Understand the Field',
    description:
      'We begin by understanding production conditions, operational challenges, and the needs of our business partners.',
  },
  {
    number: '02',
    title: 'Develop Practical Solutions',
    description:
      'We translate those needs into products, services, or technology that can be applied in real operating environments.',
  },
  {
    number: '03',
    title: 'Connect the Supply Chain',
    description:
      'We work to connect producers, suppliers, products, and buyers through clear business relationships.',
  },
  {
    number: '04',
    title: 'Grow Through Collaboration',
    description:
      'We believe long-term progress comes from consistent execution, shared learning, and reliable partnerships.',
  },
];

export interface DocumentedProject {
  id: string;
  title: string;
  category: 'Trading' | 'Nursery & Cultivation' | 'Soilblock';
  location: string;
  year: string;
  scope: string;
  summary: string;
  image: string;
  imageAlt: string;
  caseStudy: {
    background: string;
    ourScope: string;
    implementation: string;
    outcome: string;
  };
}

export const DOCUMENTED_PROJECTS: DocumentedProject[] = [
  {
    id: 'fresh-produce-export-logistics',
    title: 'Fresh Horticultural Packing & Refrigerated Export Dispatch',
    category: 'Trading',
    location: 'Indonesia (Regional Cold-Chain Facility)',
    year: 'Since 2023',
    scope:
      'Commodity sourcing, quarantine & quality inspection, cold-room staging, and reefer loading.',
    summary:
      'Ongoing coordination of fresh vegetable crates through pre-export sorting, phytosanitary inspection, and refrigerated container dispatch for regional Asian trade.',
    image: '/images/agronesia/agronesia-packing-facility.png',
    imageAlt:
      'Agronesia packing facility with blue crates of fresh cabbage undergoing inspection near cold storage',
    caseStudy: {
      background:
        'Fresh horticultural shipments require tightly timed harvesting, grading, cold-chain staging, and quarantine verification to protect produce quality in transit.',
      ourScope:
        'Agronesia Multi Trading coordinates supplier sourcing, sorting in ventilated crates, inspection readiness, and refrigerated container logistics.',
      implementation:
        'Produce is aggregated into standardized plastic crates, staged at cold storage doors for inspection, and loaded onto temperature-controlled export trailers.',
      outcome:
        'Active fresh produce export operations documented from 2023 onward (final verified destination and volume figures confirmed with management per buyer inquiry).',
    },
  },
  {
    id: 'highland-horticulture-sourcing',
    title: 'Highland Cabbage Field Cultivation & Grower Coordination',
    category: 'Nursery & Cultivation',
    location: 'Highland Production Zone, Indonesia',
    year: 'Ongoing',
    scope:
      'Field-level crop monitoring, harvest readiness assessment, and direct farmer engagement.',
    summary:
      'Direct collaboration with highland vegetable growers to align cultivation practices and harvest quality with commercial market requirements.',
    image: '/images/agronesia/agronesia-plantation.jpg',
    imageAlt:
      'Agronesia field representative kneeling beside mature green cabbages on a highland farm',
    caseStudy: {
      background:
        'Consistent market supply begins with predictable crop development, uniform head formation, and clear communication with partner farmers in the field.',
      ourScope:
        'Agronesia maintains direct presence on partner plantations to evaluate crop condition, align harvest schedules, and link farm output to trading demand.',
      implementation:
        'Regular field visits verify maturity, leaf health, and sorting standards prior to post-harvest transport to packing facilities.',
      outcome:
        'Strengthened grower-to-market alignment supporting reliable fresh commodity sourcing across seasonal cycles.',
    },
  },
  {
    id: 'soilblock-growing-media-dev',
    title: 'Soilblock Growing Media Format Development',
    category: 'Soilblock',
    location: 'Indonesia',
    year: 'Ongoing',
    scope:
      'Compressed block prototyping, nursery handling trials, and modular production alignment.',
    summary:
      'Development of uniform compressed growing media blocks in 3 × 3 cm and 4 × 4 cm commercial focus formats for organized seedling production.',
    image: '/images/agronesia/soilblock-product.png',
    imageAlt:
      'Soilblock compressed seedling media blocks arranged in a clean 5 by 8 tray formation',
    caseStudy: {
      background:
        'Conventional polybag nurseries demand significant plastic waste, manual soil filling labor, and wide bench footprints during seedling propagation.',
      ourScope:
        'Agronesia develops compressed Soilblock media alongside modular moulding equipment to streamline nursery handling and root-zone uniformity.',
      implementation:
        'Blocks are formed with pre-indented seeding cavities and clean rectilinear geometry, allowing dense tray arrangement without individual plastic sleeves.',
      outcome:
        'Commercial focus established on 3 × 3 cm and 4 × 4 cm block formats, supported by custom modular moulding configurations.',
    },
  },
];

export const COMPANY_CONTACT_INFO = {
  companyName: 'Agronesia Multi Trading',
  address: 'The Miles, Mijen, Semarang, Indonesia',
  email: 'agronesiamultitrading@gmail.com',
  whatsappPlaceholder: '[WhatsApp / Phone — Pending Official Number]',
  socialPlaceholder: '[Official Social Media Links — Pending Verification]',
  country: 'Indonesia',
};

export const MARQUEE_ITEMS = [
  'Agronesia Multi Trading · Semarang, Indonesia',
  'Nursery with Soilblock System',
  'Contract Farming Partnerships',
  'Trading Commodity · Domestic & International',
  'Frozen Commodity (In Development)',
  'Agricultural Research & Development',
];
