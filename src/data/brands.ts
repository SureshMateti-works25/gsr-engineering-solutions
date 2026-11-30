import type { BrandPartner } from '../types';

export const brandPartnersData: BrandPartner[] = [
  // ---------------- Electrical OEM Brands (From Official Flyer) ----------------
  {
    name: 'Schneider Electric',
    category: 'electrical',
    type: 'Switchgear & Power Management',
    description: 'Global pioneer in ACB, MCCB, contactors, VFDs and digital energy management solutions.',
    popular: true,
    accentColor: '#3dcd58',
    logoUrl: './brands/schneider.svg'
  },
  {
    name: 'Siemens',
    category: 'electrical',
    type: 'Industrial Automation & Switchgear',
    description: 'World-class industrial motor starters, vacuum breakers, PLCs, and power distribution switchgear.',
    popular: true,
    accentColor: '#00646e',
    logoUrl: './brands/siemens.svg'
  },
  {
    name: 'ABB',
    category: 'electrical',
    type: 'Power & Heavy Electrical Drives',
    description: 'Pioneering technology leader in heavy industrial drives, high-voltage breakers, and automation.',
    popular: true,
    accentColor: '#ff000f',
    logoUrl: './brands/abb.svg'
  },
  {
    name: 'Eaton',
    category: 'electrical',
    type: 'Powering Business Worldwide',
    description: 'Intelligent power management technologies, medium voltage switchgear, and safety circuit breakers.',
    popular: true,
    accentColor: '#00539b',
    logoUrl: './brands/eaton.svg'
  },
  {
    name: 'L&T Electrical & Automation',
    category: 'electrical',
    type: 'Low & Medium Voltage Switchgear',
    description: 'India’s foremost switchgear manufacturer for reliable motor protection, contactors, and ACB units.',
    popular: true,
    accentColor: '#005596',
    logoUrl: './brands/lnt.svg'
  },
  {
    name: 'Havells',
    category: 'electrical',
    type: 'Industrial Cables & Switchgear',
    description: 'Certified heavy industrial cables, distribution boards, MCBs, and energy-efficient lighting.',
    popular: true,
    accentColor: '#e31b23',
    logoUrl: './brands/havells.svg'
  },
  {
    name: 'Legrand',
    category: 'electrical',
    type: 'Power Distribution & Control',
    description: 'Global specialist in electrical and digital building infrastructures, busbars, and industrial plugs.',
    popular: true,
    accentColor: '#e30613',
    logoUrl: './brands/legrand.svg'
  },
  {
    name: 'CHNT',
    category: 'electrical',
    type: 'Industrial Electrical Equipment',
    description: 'Global supplier of smart clean energy and industrial electrical components, contactors & relays.',
    popular: false,
    accentColor: '#005ba4',
    logoUrl: './brands/chnt.svg'
  },
  {
    name: 'C&S Electric',
    category: 'electrical',
    type: 'Power Busduct & Controlgear',
    description: 'Leading exporter of industrial busduct systems, air circuit breakers, and control components.',
    popular: false,
    accentColor: '#004b87',
    logoUrl: './brands/cs-electric.svg'
  },
  {
    name: 'Panasonic',
    category: 'electrical',
    type: 'Sensors, Relays & Automation',
    description: 'Ultra-precision factory automation sensors, PLC controllers, and high-end industrial relays.',
    popular: true,
    accentColor: '#004098',
    logoUrl: './brands/panasonic.svg'
  },

  // ---------------- Pneumatics OEM Brands (From Official Flyer) ----------------
  {
    name: 'SMC',
    category: 'pneumatics',
    type: 'Pneumatic Automation Control',
    description: 'Global leader in pneumatic cylinders, air filter regulators, solenoid valves, and vacuum equipment.',
    popular: true,
    accentColor: '#005bac',
    logoUrl: './brands/smc.svg'
  },
  {
    name: 'FESTO',
    category: 'pneumatics',
    type: 'Pneumatic & Electric Automation',
    description: 'World-renowned German manufacturer of high-precision valve terminals, cylinders, and FRL units.',
    popular: true,
    accentColor: '#0091dc',
    logoUrl: './brands/festo.svg'
  },
  {
    name: 'AirTAC',
    category: 'pneumatics',
    type: 'Pneumatic Control Components',
    description: 'Major supplier of ISO standard pneumatic cylinders, directional solenoid valves, and fittings.',
    popular: true,
    accentColor: '#003399',
    logoUrl: './brands/airtac.svg'
  },
  {
    name: 'Mindman',
    category: 'pneumatics',
    type: 'Pneumatic Valves & Cylinders',
    description: 'High-quality fluid power components, air preparation units, and pneumatic grippers.',
    popular: true,
    accentColor: '#1d4ed8',
    logoUrl: './brands/mindman.svg'
  },
  {
    name: 'CKD',
    category: 'pneumatics',
    type: 'Precision Fluid Control Systems',
    description: 'Japanese pioneer in cleanroom pneumatic cylinders, chemical liquid valves, and FRL systems.',
    popular: false,
    accentColor: '#00843d',
    logoUrl: './brands/ckd.svg'
  },
  {
    name: 'Parker Legris',
    category: 'pneumatics',
    type: 'Push-In Fittings & Tubing',
    description: 'World-standard quick-connect push-in fittings, industrial ball valves, and high-flex PU tubes.',
    popular: true,
    accentColor: '#ffb81c',
    logoUrl: './brands/parker-legris.svg'
  },
  {
    name: 'Camozzi Automation',
    category: 'pneumatics',
    type: 'Motion & Fluid Control',
    description: 'Italian engineering excellence in digital pneumatics, proportional technology, and cylinders.',
    popular: false,
    accentColor: '#e30613',
    logoUrl: './brands/camozzi.svg'
  },
  {
    name: 'RG SS',
    category: 'pneumatics',
    type: 'Stainless Steel Pneumatics',
    description: 'Corrosion-resistant stainless steel pneumatic cylinders and specialized sanitary fittings.',
    popular: false,
    accentColor: '#475569',
    logoUrl: './brands/rg-ss.svg'
  },
  {
    name: 'Metal Work Pneumatic',
    category: 'pneumatics',
    type: 'Automation & Air Components',
    description: 'Heavy-duty pneumatic actuators, Syntesi modular FRL air preparation units, and electro-valves.',
    popular: false,
    accentColor: '#c8102e',
    logoUrl: './brands/metal-work.svg'
  },
  {
    name: 'Janatics Pneumatic',
    category: 'pneumatics',
    type: 'Industrial Fluid Power',
    description: 'Leading Indian manufacturer of rugged pneumatic cylinders, air dryers, and solenoid valves.',
    popular: true,
    accentColor: '#0047bb',
    logoUrl: './brands/janatics.svg'
  },
  {
    name: 'Yuken',
    category: 'pneumatics',
    type: 'Hydraulics & Fluid Power',
    description: 'Japanese hydraulic pumps, directional control valves, pressure relief valves, and power packs.',
    popular: false,
    accentColor: '#0284c7',
    logoUrl: './brands/yuken.svg'
  },

  // ---------------- Mechanical & Steel Brands (From Official Flyer) ----------------
  {
    name: 'Tata Steel',
    category: 'mechanical',
    type: 'SS & Alloy Structural Sections',
    description: 'World-class industrial steel, structural sections, and precision seamless pipes.',
    popular: true,
    accentColor: '#003366',
    logoUrl: './brands/tata-steel.svg'
  },
  {
    name: 'Jindal Steel & Power',
    category: 'mechanical',
    type: 'High Grade Steel & Plates',
    description: 'High tensile steel plates, ERW and seamless pipes for heavy process engineering.',
    popular: true,
    accentColor: '#004080',
    logoUrl: './brands/jindal-steel.svg'
  },
  {
    name: 'JSW Steel',
    category: 'mechanical',
    type: 'Hot Rolled & Cold Rolled Coils',
    description: 'Leading producer of coated steel, sheets, wire rods, and alloy steels.',
    popular: true,
    accentColor: '#d32f2f',
    logoUrl: './brands/jsw-steel.svg'
  },
  {
    name: 'SKF Bearings',
    category: 'mechanical',
    type: 'Precision Industrial Bearings',
    description: 'Global benchmark in deep groove ball bearings, spherical roller bearings & housing units.',
    popular: true,
    accentColor: '#005bac',
    logoUrl: './brands/skf.svg'
  },
  {
    name: 'Fenner',
    category: 'mechanical',
    type: 'Power Transmission & Couplings',
    description: 'Industrial belts, taper-lock pulleys, couplings, and power transmission drives.',
    popular: true,
    accentColor: '#d97706',
    logoUrl: './brands/fenner.svg'
  },
  {
    name: 'Elecon',
    category: 'mechanical',
    type: 'Industrial Gearboxes & Drives',
    description: 'Heavy helical, bevel-helical, and worm speed reduction gearboxes for continuous duty.',
    popular: true,
    accentColor: '#b45309',
    logoUrl: './brands/elecon.svg'
  },

  // ---------------- Water Treatment & RO Systems Partner ----------------
  {
    name: 'ECOAQUION WATER TECHNOLOGIES',
    category: 'water-treatment',
    type: 'Complete Range of Water Treatment Products & Solutions',
    tagline: 'Pure Water | Smarter Treatment | Better Performance.',
    description: 'Complete range of water treatment products & solutions: Industrial & Commercial RO Plants, Water Softeners, RO Membranes (4040/8040) & Membrane Housings, High-Pressure & Dosing Pumps, RO Spares & Accessories, and Water Treatment Chemicals.',
    popular: true,
    accentColor: '#0284c7',
    logoUrl: './brands/ecoaquion.svg',
    phone: '+91 90003 26833',
    email: 'Operations@ecoaquion.com',
    location: 'Boduppal, Hyderabad – 500092'
  }
];
