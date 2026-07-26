import { Product, Coupon, Order, BlogPost, FAQItem, Vehicle } from '../types';

export const INITIAL_VEHICLES: Vehicle[] = [
  { year: 2025, make: 'Porsche', model: '911 GT3 RS', trim: '4.0L Flat-6' },
  { year: 2025, make: 'BMW', model: 'M5 Competition', trim: '4.4L V8 Twin-Turbo' },
  { year: 2025, make: 'Mercedes-AMG', model: 'G 63', trim: '4.0L V8 Biturbo' },
  { year: 2024, make: 'Audi', model: 'RS 7 Sportback', trim: '4.0L TFSI' },
  { year: 2025, make: 'Tesla', model: 'Model S Plaid', trim: 'Tri-Motor AWD' },
  { year: 2024, make: 'Ferrari', model: 'F8 Tributo', trim: '3.9L V8' },
  { year: 2025, make: 'Lamborghini', model: 'Urus Performante', trim: '4.0L V8' },
  { year: 2024, make: 'Chevrolet', model: 'Corvette Z06', trim: '5.5L V8' },
  { year: 2025, make: 'Aston Martin', model: 'DBS Superleggera', trim: '5.2L V12' },
  { year: 2024, make: 'Land Rover', model: 'Range Rover SV', trim: '4.4L V8' },
];

export const CATEGORIES = [
  { id: 'carbon-aerodynamics', name: 'Carbon Fiber Aerodynamics', icon: 'Sparkles', count: 18, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=800&auto=format&fit=crop' },
  { id: 'interior-ambient', name: 'Executive Interior & Ambient Lighting', icon: 'Sliders', count: 14, image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800&auto=format&fit=crop' },
  { id: 'performance-exhaust', name: 'Performance Exhaust & Tuning', icon: 'Flame', count: 12, image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop' },
  { id: 'forged-wheels-calipers', name: 'Forged Wheels & Calipers', icon: 'Disc', count: 16, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=800&auto=format&fit=crop' },
  { id: 'ceramic-detailing', name: 'Ceramic Coatings & Protection', icon: 'ShieldCheck', count: 10, image: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=800&auto=format&fit=crop' },
  { id: 'custom-leather-mats', name: 'Bespoke Floor Liners & Leather', icon: 'Layers', count: 9, image: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800&auto=format&fit=crop' },
  { id: 'smart-tech-hud', name: 'Smart Tech & HUD Displays', icon: 'Cpu', count: 11, image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=800&auto=format&fit=crop' },
];

export const BRANDS = [
  { id: 'akrapovic', name: 'Akrapovič', logo: '🔥', description: 'Titanium & Carbon Performance Exhaust Systems' },
  { id: 'mansory', name: 'Mansory', logo: '👑', description: 'Ultra-Luxury Bespoke Aero Conversions' },
  { id: 'brabus', name: 'Brabus', logo: '⚡', description: 'High-Performance Supercar Tuning & Styling' },
  { id: 'vorsteiner', name: 'Vorsteiner', logo: '💎', description: 'Pre-Preg Dry Carbon Fiber Aerodynamics' },
  { id: 'brembo', name: 'Brembo Racing', logo: '🛑', description: 'Carbon Ceramic Brakes & Monoblock Calipers' },
  { id: 'recaro', name: 'Recaro Motorsport', logo: '🏎️', description: 'Bespoke Carbon Bucket Racing Seats' },
  { id: 'novitec', name: 'Novitec', logo: '🏎️', description: 'Exotic Supercar Tuning & Aero Kits' },
  { id: 'bang-olufsen', name: 'Bang & Olufsen', logo: '🔊', description: 'High-Fidelity Automotive Audio Upgrades' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'prod-001',
    sku: 'AKR-EVO-911-GT3',
    name: 'Akrapovič Slip-On Race Line Titanium Exhaust',
    slug: 'akrapovic-slip-on-race-line-titanium-exhaust',
    tagline: 'Ultralight grade-5 titanium exhaust system with carbon fiber exhaust tips.',
    description: 'Engineered specifically for exotic supercars, the Akrapovič Titanium Race Line system delivers a profound racing acoustics signature, a weight reduction of 14.2 kg over OEM, and an instant horsepower gain of +18.4 HP. Features dual handcrafted matte carbon fiber tailpipes.',
    category: 'performance-exhaust',
    brand: 'Akrapovič',
    price: 6850,
    originalPrice: 7500,
    discountPercentage: 9,
    images: [
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?q=80&w=1200&auto=format&fit=crop'
    ],
    stock: 4,
    rating: 4.9,
    reviewCount: 42,
    badge: 'Best Seller',
    compatibleVehicles: [
      { year: 2025, make: 'Porsche', model: '911 GT3 RS' },
      { year: 2024, make: 'Porsche', model: '911 GT3' },
      { year: 2025, make: 'Ferrari', model: 'F8 Tributo' },
    ],
    material: 'Titanium Grade 5 & Pre-preg Carbon Fiber',
    finish: 'Matte Raw Titanium & Satin Carbon',
    installationDifficulty: 'Professional Recommended',
    warranty: '3-Year Unlimited Mileage Manufacturer Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Weight Reduction', value: '-14.2 kg (-31.3 lbs)' },
      { name: 'Power Gain', value: '+18.4 HP @ 8,100 RPM' },
      { name: 'Torque Gain', value: '+19.8 Nm @ 6,200 RPM' },
      { name: 'Sound Level', value: '+8.5 dB over Stock' },
      { name: 'Exhaust Tip Diameter', value: '100mm Dual Carbon' },
    ],
    features: [
      'Dyno-tested power and torque increase across full RPM band',
      'Integrated electronic valve control system compatible with factory exhaust switch',
      'Precision TIG welding handcrafted in Slovenia',
      'High-heat resistant matte carbon fiber tips included',
    ],
    reviews: [
      {
        id: 'rev-101',
        userName: 'Alexander V.',
        rating: 5,
        date: '2026-06-12',
        comment: 'The sound on my 911 GT3 RS is pure magic above 6,000 RPM. Truly worth every single penny. Fitment was flawless.',
        verifiedPurchase: true,
        vehicleFitted: '2025 Porsche 911 GT3 RS',
        helpfulCount: 28,
      },
      {
        id: 'rev-102',
        userName: 'Marcus R.',
        rating: 5,
        date: '2026-05-20',
        comment: 'Noticeable throttle response improvement and incredible weight savings. White glove delivery from AutoDecor Hub was top tier.',
        verifiedPurchase: true,
        vehicleFitted: '2024 Porsche 911 GT3',
        helpfulCount: 14,
      }
    ],
    questions: [
      {
        id: 'q-201',
        question: 'Does this trigger a Check Engine Light (CEL) on 2025 models?',
        askedBy: 'Jason K.',
        askedDate: '2026-04-10',
        answer: 'No CEL. This slip-on unit retains OEM catalytic converters and mounts directly behind factory headers.',
        answeredBy: 'AutoDecor Technical Support',
        answeredDate: '2026-04-10',
      }
    ]
  },
  {
    id: 'prod-002',
    sku: 'VOR-DIF-M5-C2',
    name: 'Vorsteiner GTS-V Pre-Preg Carbon Fiber Rear Diffuser',
    slug: 'vorsteiner-gts-v-pre-preg-carbon-fiber-rear-diffuser',
    tagline: 'High-downforce autoclaved 2x2 weave dry carbon rear diffuser.',
    description: 'Crafted in an autoclave using 100% pre-impregnated carbon fiber, the Vorsteiner GTS-V Rear Diffuser optimizes rear underbody airflow while dramatic carbon fins frame your quad exhaust tips in aggressive luxury style.',
    category: 'carbon-aerodynamics',
    brand: 'Vorsteiner',
    price: 3490,
    originalPrice: 3890,
    discountPercentage: 10,
    images: [
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 6,
    rating: 4.95,
    reviewCount: 38,
    badge: 'Carbon Fiber',
    compatibleVehicles: [
      { year: 2025, make: 'BMW', model: 'M5 Competition' },
      { year: 2024, make: 'Audi', model: 'RS 7 Sportback' },
      { year: 2025, make: 'Mercedes-AMG', model: 'G 63' },
    ],
    material: '2x2 Weave Pre-Preg Autoclaved Carbon Fiber',
    finish: 'High-Gloss UV Protective Clear Coat',
    installationDifficulty: 'Moderate (30-60 mins)',
    warranty: '2-Year Clearcoat & Construction Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Manufacturing Method', value: 'Autoclave Dry Carbon' },
      { name: 'Weave Pattern', value: '2x2 Twill' },
      { name: 'UV Protection', value: '5-Layer Ceramic UV Clear Coat' },
      { name: 'Weight', value: '1.8 kg (3.9 lbs)' },
    ],
    features: [
      'Direct bolt-on replacement for factory plastic bumper apron',
      'Computational Fluid Dynamics (CFD) tested for optimized rear downforce',
      'Aerodynamically functional diffuser strakes',
      'Includes stainless hardware and high-grade 3M adhesive bonding tabs',
    ],
    reviews: [
      {
        id: 'rev-201',
        userName: 'David S.',
        rating: 5,
        date: '2026-06-02',
        comment: 'The weave match on this dry carbon is flawless. Fits my M5 Competition like an OEM BMW M Performance part!',
        verifiedPurchase: true,
        vehicleFitted: '2025 BMW M5 Competition',
        helpfulCount: 19,
      }
    ],
    questions: []
  },
  {
    id: 'prod-003',
    sku: 'BRB-AMB-G63-STAR',
    name: 'Brabus Masterpiece Starlight Fiber-Optic Ambient Headliner',
    slug: 'brabus-masterpiece-starlight-fiber-optic-headliner',
    tagline: 'Custom hand-woven alcantara headliner with 1,200 twinkling fiber-optic stars.',
    description: 'Transform your vehicle interior into an celestial sanctuary. The Brabus Masterpiece Headliner features 1,200 individually routed glass fiber optic lights embedded into genuine Italian Alcantara, controlled via smartphone app or OEM infotainment.',
    category: 'interior-ambient',
    brand: 'Brabus',
    price: 5200,
    originalPrice: 5800,
    discountPercentage: 10,
    images: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 3,
    rating: 5.0,
    reviewCount: 24,
    badge: 'Limited Edition',
    compatibleVehicles: [
      { year: 2025, make: 'Mercedes-AMG', model: 'G 63' },
      { year: 2025, make: 'Tesla', model: 'Model S Plaid' },
      { year: 2024, make: 'Land Rover', model: 'Range Rover SV' },
      { year: 2025, make: 'Aston Martin', model: 'DBS Superleggera' },
    ],
    material: 'Premium Italian Alcantara & Pure Glass Fiber Optics',
    finish: 'Deep Onyx Black with Custom Color Micro-Stitching',
    installationDifficulty: 'Professional Recommended',
    warranty: '5-Year LED & Fiber Optic System Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Star Light Points', value: '1,200 Individually Dimming Stars' },
      { name: 'Color Modes', value: '16.8 Million RGB Colors + Shooting Star Effects' },
      { name: 'Control', value: 'iOS/Android App, Bluetooth 5.3 & Wireless Remote' },
      { name: 'Power Consumption', value: '< 15 Watts' },
    ],
    features: [
      'Dynamic shooting star animation mode with adjustable frequency',
      'Acoustic sound dampening foam backing reduces cabin road noise',
      'Seamless CAN-bus integration with factory interior lighting triggers',
    ],
    reviews: [
      {
        id: 'rev-301',
        userName: 'Sultan A.',
        rating: 5,
        date: '2026-07-01',
        comment: 'Absolute showstopper when opening the doors at night. The shooting star mode looks identical to my Rolls-Royce Ghost.',
        verifiedPurchase: true,
        vehicleFitted: '2025 Mercedes-AMG G 63',
        helpfulCount: 31,
      }
    ],
    questions: []
  },
  {
    id: 'prod-004',
    sku: 'BRE-CCM-MONO6',
    name: 'Brembo GTR Carbon Ceramic Monoblock Brake Kit',
    slug: 'brembo-gtr-carbon-ceramic-monoblock-brake-kit',
    tagline: '6-Piston forged aluminum racing calipers with 410mm carbon ceramic rotors.',
    description: 'Engineered for extreme track braking endurance and zero brake fade. The Brembo GTR kit combines billet nickel-plated 6-piston monoblock calipers with lightweight carbon ceramic matrix rotors, shedding 22 kg of unsprung rotational mass.',
    category: 'forged-wheels-calipers',
    brand: 'Brembo Racing',
    price: 11950,
    originalPrice: 12800,
    discountPercentage: 6,
    images: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 2,
    rating: 4.92,
    reviewCount: 19,
    badge: 'Best Seller',
    compatibleVehicles: [
      { year: 2025, make: 'Porsche', model: '911 GT3 RS' },
      { year: 2025, make: 'Lamborghini', model: 'Urus Performante' },
      { year: 2024, make: 'Ferrari', model: 'F8 Tributo' },
      { year: 2024, make: 'Chevrolet', model: 'Corvette Z06' },
    ],
    material: 'Carbon-Silicon Carbide Matrix & Forged Billet Aluminum',
    finish: 'Hard Anodized Nickel Polish with Racing Red Logo',
    installationDifficulty: 'Professional Recommended',
    warranty: 'Lifetime Caliper Warranty / 50k-Mile Rotor Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Front Rotor Size', value: '410mm x 38mm Carbon Ceramic' },
      { name: 'Rear Rotor Size', value: '390mm x 32mm Carbon Ceramic' },
      { name: 'Caliper Construction', value: '6-Piston CNC Billet Monoblock' },
      { name: 'Weight Saving', value: '-22.4 kg (-49.3 lbs) Unsprung Mass' },
    ],
    features: [
      'Thermal resistance tested up to 1,200°C without brake fade',
      'Includes braided stainless steel brake lines and racing ceramic pads',
      'Significantly reduces dust buildup on luxury wheels',
    ],
    reviews: [],
    questions: []
  },
  {
    id: 'prod-005',
    sku: 'MAN-STE-URUS-C1',
    name: 'Mansory Forged Carbon & Alcantara Sport Steering Wheel',
    slug: 'mansory-forged-carbon-alcantara-sport-steering-wheel',
    tagline: 'Custom ergonomic steering wheel with integrated digital LED shift display.',
    description: 'Handcrafted by Mansory artisans, featuring crushed marble-pattern forged carbon fiber top and bottom sections, black perforated Italian Alcantara grips, red center alignment stripe, and an integrated OLED screen displaying RPM, speed, and oil temperature.',
    category: 'interior-ambient',
    brand: 'Mansory',
    price: 3890,
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 5,
    rating: 4.88,
    reviewCount: 15,
    badge: 'Carbon Fiber',
    compatibleVehicles: [
      { year: 2025, make: 'Lamborghini', model: 'Urus Performante' },
      { year: 2025, make: 'Porsche', model: '911 GT3 RS' },
      { year: 2025, make: 'BMW', model: 'M5 Competition' },
    ],
    material: 'Forged Chopped Carbon Fiber & Perforated Alcantara',
    finish: 'Satin Forged Marble Carbon & Crimson Stitching',
    installationDifficulty: 'Moderate (30-60 mins)',
    warranty: '2-Year Craftsmanship Warranty',
    isFeatured: false,
    specifications: [
      { name: 'Display Screen', value: '0.96-inch High-Contrast OLED Shift Light' },
      { name: 'LED Shift Indicator', value: '20 LED Sequential Race Lights' },
      { name: 'Airbag Transfer', value: 'Uses Factory Airbag & Steering Controls' },
      { name: 'Heating Support', value: 'Retains OEM Steering Wheel Heater' },
    ],
    features: [
      'Plug-and-play OBD2 wireless receiver for instant telemetry readings',
      '0-60 mph lap timer and g-force meter built into steering display',
      'Contoured thumb rests for high-speed track grip control',
    ],
    reviews: [],
    questions: []
  },
  {
    id: 'prod-006',
    sku: 'BO-AUD-3DSOUND',
    name: 'Bang & Olufsen 3D Advanced Acoustic Sound Upgrade',
    slug: 'bang-olufsen-3d-advanced-acoustic-sound-upgrade',
    tagline: '1,920W 23-speaker motorized acoustic lens sound system.',
    description: 'Experience studio master audio quality inside your luxury cabin. Includes motorized acoustic lens tweeters that rise silently from the dashboard upon ignition, a 1,920-watt Class-D ICEpower amplifier, and 23 active drivers with bespoke aluminum speaker grilles.',
    category: 'smart-tech-hud',
    brand: 'Bang & Olufsen',
    price: 4950,
    originalPrice: 5400,
    discountPercentage: 8,
    images: [
      'https://images.unsplash.com/photo-1508974239320-0a029497e820?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 4,
    rating: 4.96,
    reviewCount: 29,
    badge: 'New',
    compatibleVehicles: [
      { year: 2024, make: 'Audi', model: 'RS 7 Sportback' },
      { year: 2025, make: 'Tesla', model: 'Model S Plaid' },
      { year: 2024, make: 'Land Rover', model: 'Range Rover SV' },
    ],
    material: 'Anodized Billet Aluminum & Kevlar Cone Drivers',
    finish: 'Brushed Silver Aluminum with Laser-Cut Acoustic Apertures',
    installationDifficulty: 'Professional Recommended',
    warranty: '3-Year Premium Audio Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Total Output Power', value: '1,920 Watts RMS' },
      { name: 'Speaker Count', value: '23 Precision Drivers + 10-inch Subwoofer' },
      { name: 'Frequency Response', value: '18 Hz - 40,000 Hz' },
      { name: 'Sound Modes', value: 'Symphony Hall, Studio Monitor, 3D Spatial Surround' },
    ],
    features: [
      'Motorized Acoustic Lens Technology (ALT) dashboard deployment',
      'Vehicle noise compensation technology dynamically balances volume for wind noise',
      'Pre-tuned equalizer profiles specific to vehicle cabin acoustics',
    ],
    reviews: [],
    questions: []
  },
  {
    id: 'prod-007',
    sku: 'CER-GRA-9H-SHIELD',
    name: 'Graphene Matrix Ceramic Shield 9H+ Ultra Detailer Kit',
    slug: 'graphene-matrix-ceramic-shield-9h-kit',
    tagline: 'Professional 10-year graphene ceramic coating kit for paint & carbon.',
    description: 'The ultimate barrier against scratches, chemical etching, bird droppings, and UV radiation. Formulated with reduced graphene oxide nanotechnology, creating an ultra-hydrophobic contact angle of 118° that repels dirt and water effortlessly.',
    category: 'ceramic-detailing',
    brand: 'AutoDecor Hub',
    price: 340,
    originalPrice: 420,
    discountPercentage: 19,
    images: [
      'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 25,
    rating: 4.89,
    reviewCount: 64,
    badge: 'Sale',
    compatibleVehicles: INITIAL_VEHICLES, // Compatible with all vehicles!
    material: 'Reduced Graphene Oxide & SiO2 Liquid Nanotechnology',
    finish: 'Deep Wet-Look High Gloss & Slick Touch',
    installationDifficulty: 'Easy (Plug & Play)',
    warranty: '10-Year Surface Protection Guarantee',
    isFeatured: false,
    specifications: [
      { name: 'Hardness Level', value: '9H+ Mohs Scale' },
      { name: 'Water Contact Angle', value: '118 Degrees Hydrophobic' },
      { name: 'Thermal Resistance', value: 'Up to 1,400°F' },
      { name: 'Coverage', value: 'Full Supercar Paintwork + Wheels & Carbon (100ml)' },
    ],
    features: [
      'Complete DIY kit includes prep degreaser, 2 coating bottles, suede applicators, and microfibers',
      'Self-healing technology diminishes fine micro-swirls under heat exposure',
      'Safe for matte paint, glossy clear coats, and exposed carbon fiber',
    ],
    reviews: [],
    questions: []
  },
  {
    id: 'prod-008',
    sku: 'REC-RCB-GT3-CARBON',
    name: 'Recaro Podium Carbon Motorsport Racing Bucket Seat Pair',
    slug: 'recaro-podium-carbon-motorsport-racing-bucket-seat-pair',
    tagline: 'FIA-approved ultra-lightweight carbon shell racing seats.',
    description: 'The world’s lightest street-legal racing seat shell. Weighing only 4.3 kg per seat, the Recaro Podium features an ergonomically molded carbon fiber shell, custom leather upholstery inserts, and FIA 8855-1999 track certification.',
    category: 'custom-leather-mats',
    brand: 'Recaro Motorsport',
    price: 7400,
    originalPrice: 8100,
    discountPercentage: 8,
    images: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=1200&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=1200&auto=format&fit=crop',
    ],
    stock: 3,
    rating: 4.97,
    reviewCount: 31,
    badge: 'Best Seller',
    compatibleVehicles: [
      { year: 2025, make: 'Porsche', model: '911 GT3 RS' },
      { year: 2024, make: 'Chevrolet', model: 'Corvette Z06' },
      { year: 2025, make: 'BMW', model: 'M5 Competition' },
    ],
    material: 'Autoclaved Carbon Fiber & Nappa Leather with Perforated Micro-Suede',
    finish: 'Visible Gloss Carbon Weave & Rosso Red Stitching',
    installationDifficulty: 'Moderate (30-60 mins)',
    warranty: '5-Year Structural Integrity Warranty',
    isFeatured: true,
    specifications: [
      { name: 'Seat Shell Weight', value: '4.3 kg (9.4 lbs) per Seat' },
      { name: 'Certification', value: 'FIA Approved 8855-1999 & ABE Street Legal' },
      { name: 'Harness Support', value: 'Compatible with 4, 5, and 6-Point Harnesses' },
      { name: 'Pass-through Slots', value: 'Dual Carbon Fiber Belt Slots' },
    ],
    features: [
      'Modular padding cushions can be adjusted or replaced easily for custom driver fit',
      'Integrated lumbar support designed with orthopedic motorsport specialists',
      'Includes subframe mounting sliders and side mounting brackets',
    ],
    reviews: [],
    questions: []
  }
];

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'LUXURY20',
    discountType: 'percentage',
    discountValue: 20,
    minSpend: 500,
    description: '20% OFF on all orders over $500',
  },
  {
    code: 'AUTODECOR100',
    discountType: 'fixed',
    discountValue: 100,
    minSpend: 1000,
    description: '$100 Instant Discount on orders over $1,000',
  },
  {
    code: 'EXPRESSVIP',
    discountType: 'percentage',
    discountValue: 10,
    minSpend: 0,
    description: '10% OFF + VIP Priority Delivery',
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-8812',
    orderNumber: 'ADH-98421',
    createdAt: '2026-07-20T14:22:00Z',
    customerName: 'Sultan Al-Mansoor',
    customerEmail: 'sultan@luxuryauto.com',
    customerPhone: '+1 (555) 019-2834',
    shippingAddress: {
      fullName: 'Sultan Al-Mansoor',
      email: 'sultan@luxuryauto.com',
      phone: '+1 (555) 019-2834',
      addressLine1: '742 Beverly Park Circle',
      city: 'Beverly Hills',
      state: 'CA',
      postalCode: '90210',
      country: 'United States'
    },
    items: [
      {
        id: 'item-1',
        productId: 'prod-001',
        productName: 'Akrapovič Slip-On Race Line Titanium Exhaust',
        productImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800&auto=format&fit=crop',
        sku: 'AKR-EVO-911-GT3',
        quantity: 1,
        unitPrice: 6850,
        totalPrice: 6850,
        fittedVehicle: '2025 Porsche 911 GT3 RS'
      }
    ],
    subtotal: 6850,
    discount: 1370,
    couponCode: 'LUXURY20',
    shippingFee: 0,
    tax: 438.40,
    total: 5918.40,
    paymentMethod: 'Credit Card (Stripe)',
    paymentStatus: 'Paid',
    orderStatus: 'In Transit',
    trackingNumber: 'FDX-778912309',
    carrier: 'FedEx Custom Critical Air',
    estimatedDelivery: '2026-07-28',
    trackingSteps: [
      { status: 'Pending', date: '2026-07-20 14:22', location: 'Los Angeles, CA', description: 'Order confirmed & placed', completed: true },
      { status: 'Processing', date: '2026-07-21 09:15', location: 'AutoDecor Hub Warehouse', description: 'Item picked & undergoing 12-point fitment check', completed: true },
      { status: 'Quality Inspection', date: '2026-07-22 11:30', location: 'AutoDecor Hub QC Lab', description: 'Carbon finish & welds verified certified pass', completed: true },
      { status: 'Shipped', date: '2026-07-23 16:45', location: 'LAX Air Cargo Logistics', description: 'Loaded onto express cargo flight', completed: true },
      { status: 'In Transit', date: '2026-07-25 08:10', location: 'Memphis Air Hub', description: 'In transit to destination facility', completed: true },
      { status: 'Out for Delivery', date: '2026-07-28 08:00', location: 'Beverly Hills Regional Hub', description: 'Scheduled for white-glove delivery', completed: false },
      { status: 'Delivered', date: '2026-07-28 14:00', location: 'Customer Residence', description: 'Signed and delivered', completed: false },
    ]
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Evolution of Dry Carbon Fiber in Modern Supercars',
    slug: 'evolution-of-dry-carbon-fiber-supercars',
    excerpt: 'Discover why autoclaved 2x2 dry carbon fiber outperforms traditional wet carbon in structural stiffness, weight, and long-term UV durability.',
    coverImage: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=1200&auto=format&fit=crop',
    content: 'Carbon fiber has transcended from aerospace engineering to become the ultimate symbol of automotive performance and luxury. Autoclaved dry carbon fiber represents the pinnacle of composite technology...',
    author: 'Elena Rostova',
    authorRole: 'Aerodynamics Lead Specialist',
    publishedDate: '2026-07-15',
    category: 'Engineering & Materials',
    readTime: '6 min read',
    tags: ['Carbon Fiber', 'Aerodynamics', 'Supercars', 'Vorsteiner']
  },
  {
    id: 'blog-2',
    title: '5 Crucial Exhaust System Modifications for Exotic Sound',
    slug: '5-crucial-exhaust-modifications-exotic-sound',
    excerpt: 'How titanium valved exhausts balance deep idling growls with high-frequency track screams without cabin drone.',
    coverImage: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop',
    content: 'An exotic supercar exhaust is an acoustic instrument tuned to perfection. Titanium grade-5 offers a higher natural resonance frequency than stainless steel...',
    author: 'Dominic Vance',
    authorRole: 'Master Powertrain Engineer',
    publishedDate: '2026-07-02',
    category: 'Exhaust & Performance',
    readTime: '8 min read',
    tags: ['Akrapovič', 'Titanium Exhaust', 'Porsche GT3', 'Sound Tuning']
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I ensure a product will fit my specific car model?',
    answer: 'AutoDecor Hub guarantees 100% fitment accuracy when using our interactive Vehicle Fitment Finder ("My Garage"). Select your exact Year, Make, Model, and Trim before ordering. Every order is cross-checked by our fitment engineers prior to dispatch.',
    category: 'Fitment & Compatibility'
  },
  {
    id: 'faq-2',
    question: 'What is your shipping time for high-value carbon fiber parts?',
    answer: 'We offer VIP Express Courier delivery worldwide. In-stock items ship within 24-48 hours with full insurance and tracking. Delivery typically takes 2-5 business days via FedEx Custom Critical or DHL Express Air.',
    category: 'Shipping & Delivery'
  },
  {
    id: 'faq-3',
    question: 'What is your return and warranty policy?',
    answer: 'We provide a 30-day risk-free hassle-free return window for all uninstalled accessories in original packaging. Additionally, all carbon fiber and exhaust products come backed by a minimum 2 to 5-year warranty against yellowing, clear coat peeling, and structural failure.',
    category: 'Returns & Warranty'
  },
  {
    id: 'faq-4',
    question: 'Do you offer professional installation support?',
    answer: 'Yes! All accessories include detailed installation guides and specs. Furthermore, our technical concierge team is available 24/7 to assist your local certified mechanic via video call or phone.',
    category: 'Installation & Care'
  }
];
