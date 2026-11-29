export interface WaterTreatmentSection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  badge: string;
  iconName: string;
  overview: string;
  keyPoints: string[];
  specs?: {
    headers: string[];
    rows: string[][];
  };
  features?: {
    title: string;
    items: string[];
  }[];
  applications?: string[];
  approach?: string;
  whatsappMessage: string;
}

export const waterTreatmentSixSections: WaterTreatmentSection[] = [
  {
    id: 'ro-plants',
    number: '01',
    title: 'RO Plants',
    subtitle: 'Reliable Reverse Osmosis Solutions for Industrial, Commercial & Institutional Water Treatment',
    badge: 'Desalination & High Recovery',
    iconName: 'Droplets',
    overview: 'Reverse Osmosis (RO) is a membrane-based purification process that uses hydraulic pressure to separate dissolved salts, heavy metals, silica, hardness minerals, and other unwanted contaminants from raw feed water. A correctly engineered RO system delivers consistent, high-purity product water quality for process, utility, boiler feed, and drinking water applications.',
    keyPoints: [
      'Comprehensive raw feed-water analysis (SDI, TDS, silica, hardness & heavy metals)',
      'Engineered for 70% to 85% optimal recovery based on raw water scaling limits',
      'Integrated Clean-In-Place (CIP) systems to maximize membrane lifespan',
      'Automated permeate auto-flush, low/high pressure cut-offs & conductivity monitoring'
    ],
    features: [
      {
        title: 'Our RO Solution Range',
        items: [
          'Compact commercial RO plants (250 LPH to 2,000 LPH)',
          'Heavy industrial multi-stage RO plants (5 m³/hr to 100+ m³/hr)',
          'Single & multi-stage configurations with interstage booster pumps',
          'High-grade piping options: FRP, SS 316L, SS 304, and SCH 80 UPVC',
          'Complete pre-treatment integration (Sand, Carbon & Softener filters)',
          'Chemical dosing & antiscalant injection systems included'
        ]
      },
      {
        title: 'Performance-Focused Engineering',
        items: [
          'Feed-water analysis & silt density index (SDI) verification',
          'Optimum membrane selection (low fouling, high rejection, brackish water)',
          'Hydraulic balance modeling to prevent premature scaling and fouling',
          'Energy-efficient vertical multi-stage pump pairings reducing operational cost'
        ]
      }
    ],
    applications: [
      'Industrial process water',
      'Boiler & cooling-tower make-up',
      'Pharmaceutical & food industries',
      'Hotels, hospitals & institutions',
      'Commercial drinking-water systems',
      'ETP/STP tertiary polishing & ZLD reuse'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about your Industrial & Commercial RO Plants.'
  },
  {
    id: 'water-softeners',
    number: '02',
    title: 'Water Softeners',
    subtitle: 'Efficient Hardness Reduction for Protecting RO Systems, Boilers & Industrial Utilities',
    badge: 'Ion Exchange Scale Protection',
    iconName: 'ShieldCheck',
    overview: 'A water softener removes hardness-causing minerals—specifically Calcium (Ca²⁺) and Magnesium (Mg²⁺)—from raw water through an ion exchange process, providing soft, scale-free water. Hard water passes through a high-capacity food-grade cation-exchange resin bed charged with sodium ions (Na⁺). When the resin capacity is exhausted, an automated brine (salt solution) regeneration cycle fully recharges the bed for the next service cycle.',
    keyPoints: [
      'Operating Cycle: Service → Backwash → Brine Draw & Slow Rinse → Fast Rinse → Service',
      'Prevents irreversible calcium carbonate and sulfate scaling in RO membranes',
      'Improves boiler heat-transfer efficiency and prevents costly tube failures',
      'Reduces chemical cleaning frequency and plant descaling downtime'
    ],
    features: [
      {
        title: 'Where Softeners Help',
        items: [
          'Reduce scaling in downstream heat exchangers, cooling towers & pipelines',
          'Protect RO pretreatment and enhance downstream membrane stability',
          'Improve boiler-feed water quality, maintaining steam purity',
          'Lower overall chemical descaling and maintenance costs',
          'Support consistent, automated 24/7 operation of water utilities'
        ]
      },
      {
        title: 'Efficiency Factors & Pretreatment Note',
        items: [
          'Feed-water hardness and flow velocity determine resin bed volume sizing',
          'High-grade polystyrene divinylbenzene (DVB) cation resin ensures high capacity',
          'Accurate brine salt dosage (120–160g NaCl per liter of resin) for complete regeneration',
          'Automatic multiport control valves (Fleck / Runxin / Autotrol compatible)',
          'Note: A softener removes hardness; upstream filtration is recommended if turbidity or iron exceeds limits'
        ]
      }
    ],
    applications: [
      'Boiler feed pre-treatment',
      'Cooling tower make-up softening',
      'RO pre-treatment hardness removal',
      'Textile dyeing & washing lines',
      'Laundry & hospitality facilities',
      'Commercial HVAC & heat exchangers'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about your Water Softener Systems & Cation Resin.'
  },
  {
    id: 'ro-membranes',
    number: '03',
    title: 'RO Membranes & Membrane Housings',
    subtitle: 'Brackish-Water Membranes & Pressure Vessels for Dependable RO Performance',
    badge: 'High Salt Rejection (Up to 99.6%)',
    iconName: 'Layers',
    overview: 'High-performance polyamide thin-film composite (TFC) spiral-wound brackish-water RO membranes and high-strength filament-wound FRP pressure vessels engineered for high permeate flux, low energy consumption, and long operational life under tough water conditions.',
    keyPoints: [
      'Ultra-high salt rejection up to 99.6% across silica, sulfates, chlorides & heavy ions',
      'Available in standard 4040, 4040 High Flow, 8040, and BW 8040 configurations',
      'Filament-wound FRP pressure vessels rated from 300 PSI up to 1,200 PSI',
      'Compatible with leading global makes: DuPont FilmTec, Hydranautics, Toray, Vontron, LG Chem'
    ],
    specs: {
      headers: ['Membrane Type', 'Salt Rejection', 'Permeate Flow (GPD)', 'Permeate Flow (LPH)', 'Operating Pressure'],
      rows: [
        ['4040 Standard', '99.00%', '2,400 – 2,600 GPD', '380 – 410 LPH', '800 – 1,200 psi (55–83 bar)'],
        ['4040 High Flow', '99.00%', '3,500 – 3,900 GPD', '550 – 615 LPH', '800 – 1,200 psi (55–83 bar)'],
        ['8040 Industrial', '99.50%', '9,000 – 10,500 GPD', '1,420 – 1,650 LPH', '800 – 1,200 psi (55–83 bar)'],
        ['BW 8040 Brackish', '99.60%', '8,000 – 9,500 GPD', '1,260 – 1,500 LPH', '800 – 1,200 psi (55–83 bar)']
      ]
    },
    features: [
      {
        title: 'Brackish Water RO Membranes',
        items: [
          'High salt rejection (up to 99.60%) with high flow recovery',
          'Low energy consumption formulation lowering feed pump kW demand',
          'Tolerant across pH 2–11 continuous and pH 1–12 during chemical CIP',
          'High mechanical durability against pressure fluctuations and foulants'
        ]
      },
      {
        title: 'Membrane Housings & Pressure Vessels',
        items: [
          'Standard spiral-wound element sizes (4" and 8" diameter)',
          'End-port and side-port multi-element vessels (1 to 8 elements per vessel)',
          'Hydrotested filament-wound FRP and 316L SS pressure containment',
          'Precision end caps, aluminum retaining clamps, EPDM brine seals & O-rings'
        ]
      }
    ],
    applications: [
      'Industrial brackish groundwater desalination',
      'Effluent recycling & tertiary RO polishing',
      'High-purity process water generation',
      'Boiler make-up demineralization skids'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about RO Membranes (4040/8040) and FRP Membrane Housings.'
  },
  {
    id: 'dosing-pumps',
    number: '04',
    title: 'High-Pressure & Dosing Pumps',
    subtitle: 'Critical Pumping Equipment for RO Feed, High-Pressure Service and Chemical Dosing',
    badge: 'Power & Precision for Every Stream',
    iconName: 'Gauge',
    overview: 'Pumping equipment engineered specifically for the demanding hydraulic and chemical conditions of water treatment plants. Combines heavy-duty vertical multi-stage centrifugal pumps for high-pressure membrane feed with electronic and mechanical diaphragm dosing pumps for pinpoint chemical metering.',
    keyPoints: [
      'Vertical multi-stage inline pumps with SS 304 / SS 316 / Duplex wetted parts',
      'Continuous 24/7 duty mechanical seals rated for high discharge pressures (up to 40 Bar)',
      'Digital pulse and 4-20mA automated pacing chemical dosing pumps',
      'Complete accessories: pulsation dampeners, glycerin gauges, foot valves & injection quills'
    ],
    features: [
      {
        title: 'High Pressure Pumps',
        items: [
          'RO high-pressure feed and booster applications',
          'Multi-stage inline vertical & horizontal configurations',
          'Flow rates from 1 m³/hr to 150+ m³/hr with high discharge heads',
          'IE3 / IE4 energy-efficient motors delivering substantial power savings'
        ]
      },
      {
        title: 'Precision Dosing Pumps',
        items: [
          'RO antiscalant, pH adjustment (acid/caustic) & biocide dosing',
          'Boiler oxygen scavengers and cooling water corrosion inhibitor injection',
          'Liquid heads available in PVDF, PTFE, SS 316, or Polypropylene (PP)',
          'Micron-accurate stroke length & frequency regulation'
        ]
      },
      {
        title: 'Vital Hydraulic Accessories',
        items: [
          'Glycerin-filled SS pressure gauges (0–10, 0–40, 0–70 Bar)',
          'Bladder-type pulsation dampeners for laminar chemical flow',
          'Weighted foot valves with suction strainers',
          'Spring-loaded PTFE / SS 316 injection quills preventing back-siphoning',
          'Non-return check valves (NRVs) & pressure relief valves (PRV)'
        ]
      }
    ],
    applications: [
      'RO high-pressure feed pumping',
      'Antiscalant & chemical metering',
      'Boiler chemical dosing systems',
      'Cooling-tower biocide injection',
      'ETP coagulation & flocculation dosing'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about High-Pressure RO Pumps and Chemical Dosing Pumps.'
  },
  {
    id: 'ro-spares',
    number: '05',
    title: 'RO Spares & Accessories',
    subtitle: 'Essential Components for Installation, Maintenance & Rapid Replacement',
    badge: '100% OEM Compatible • Zero Downtime',
    iconName: 'Wrench',
    overview: 'Fast access to compatible, certified replacement spares prevents unexpected plant shutdowns, reduces expensive downtime, protects high-cost membrane elements from upstream contamination, and maintains steady permeate production rates.',
    keyPoints: [
      'Comprehensive inventory of filtration cartridges, bag filters & FRP vessels',
      'Genuine membrane housing end caps, victaulic couplings, adaptors & O-rings',
      'Schedule 80 UPVC / CPVC pipes, fittings, solenoid valves & ball valves',
      'Inline rotameters, digital TDS/conductivity controllers & pressure switches'
    ],
    features: [
      {
        title: '1. Filtration & Vessels',
        items: [
          'Cartridge filters: Spun PP, wound & pleated (1µ, 5µ, 10µ, 20" & 40" slim/jumbo)',
          'Bag filters & stainless steel bag filter housings',
          'FRP structural pressure vessels (sizes 0844 up to 6386)',
          'Manual & automatic multiport valves (MPVs) for filters & softeners'
        ]
      },
      {
        title: '2. RO Hardware Components',
        items: [
          'Membrane housing end caps (4" & 8"), permeate tubes & interconnectors',
          'High-pressure SS victaulic grooved couplings & flexible couplings',
          'Food-grade EPDM brine seals, vessel head O-rings & silicone grease'
        ]
      },
      {
        title: '3. Piping, Valves & Fittings',
        items: [
          'UPVC / CPVC Schedule 80 pipes, elbows, tees, unions, adaptors',
          'UPVC & SS ball valves, non-return valves (NRVs), butterfly valves',
          '2-way pilot operated solenoid valves for automated flush'
        ]
      },
      {
        title: '4. Pump Spares & Dosing Components',
        items: [
          'Vertical multi-stage pump mechanical seals, impellers & diffusers',
          'Dosing pump replacement heads, PTFE diaphragms & ceramic valve balls',
          'Dosing chemical tubing (LDPE, PTFE, braided PVC) & calibration cylinders'
        ]
      },
      {
        title: '5. Instrumentation & Monitoring',
        items: [
          'Glycerin-filled bottom & back connection pressure gauges',
          'Inline acrylic rotameters / flow meters (LPM / GPH / m³/hr)',
          'Panel-mount digital TDS / Conductivity meters & sensor probes',
          'Low-pressure switches (LPS) & high-pressure cut-offs (HPS)'
        ]
      },
      {
        title: '6. General Plant Hardware',
        items: [
          'SS pipe clamps, saddle mounts, unistrut channels, hardware fasteners',
          'Sampling valves, rotameter needle valves, magnetic level switches',
          'Micron filter housing spanner wrenches & water testing kits'
        ]
      }
    ],
    applications: [
      'Routine quarterly RO maintenance',
      'Emergency replacement spares',
      'Plant retrofitting & capacity upgrades',
      'Water utility piping & instrumentation'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about RO Spares, Cartridge Filters & Accessories.'
  },
  {
    id: 'treatment-chemicals',
    number: '06',
    title: 'Water Treatment Chemicals',
    subtitle: 'Specialty Chemistry for RO, Boiler, Cooling-Water and Wastewater Systems',
    badge: 'Formulated for Maximum Equipment Life',
    iconName: 'FlaskConical',
    overview: 'Specialty formulations engineered to prevent scaling, corrosion, biological fouling, and suspended solids deposition across industrial water systems. Chemical dosing is scientifically selected based on comprehensive water analysis, Langlier Saturation Index (LSI), recovery rate, and system metallurgy.',
    keyPoints: [
      'Broad-spectrum RO antiscalants inhibiting silica, carbonate & sulfate scaling',
      'Dual alkaline and acidic Clean-In-Place (CIP) membrane cleaning chemicals',
      'High-efficiency boiler oxygen scavengers, scale inhibitors & sludge conditioners',
      'Cooling-tower dual biocide programs & biodispersants for Legionella control',
      'Coagulants, polyacrylamide flocculants & decolorants for ETP/STP clarifiers'
    ],
    features: [
      {
        title: 'RO Membrane Chemicals',
        items: [
          'RO Antiscalants: High-efficiency polycarboxylate & phosphonate blends preventing silica, CaCO₃, CaSO₄, BaSO₄ scaling',
          'Membrane Cleaning Chemicals (CIP): High-pH alkaline cleaners for organic biofouling/silt; Low-pH acidic cleaners for mineral scale & iron dissolution',
          'Non-Oxidizing Biocides: Isothiazolinone sanitizers eliminating biofilms without degrading polyamide membrane layers',
          'pH / Alkalinity Adjusters: Food-grade neutralizing chemicals for permeate stabilization'
        ]
      },
      {
        title: 'Boiler Water Chemicals',
        items: [
          'Scale & Corrosion Inhibitors: Phosphate-based & all-polymer formulations preventing crystal adherence on tubes',
          'Oxygen Scavengers: Hydrazine-free catalyzed sodium bisulfite / DEHA preventing oxygen pitting corrosion',
          'pH / Alkalinity Builders: Maintaining passivated magnetite layer on steel boiler surfaces',
          'Sludge Conditioners: Synthetic polymers keeping hardness precipitates in mobile fluid suspension for blowdown'
        ]
      },
      {
        title: 'Cooling Tower Chemicals',
        items: [
          'Scale & Corrosion Inhibitors: Zinc-phosphonate & polymer blends protecting mild steel, copper & galvanized coils',
          'Dual Biocide Programs: Alternating oxidizing & non-oxidizing biocides preventing bacterial resistance',
          'Biodispersants: Surfactant agents penetrating and sloughing off algal mats and microbiological slime'
        ]
      },
      {
        title: 'Polymers & ETP/STP Wastewater Programs',
        items: [
          'Coagulants: Polyaluminium Chloride (PAC), Alum, and inorganic coagulant formulations',
          'Flocculants: High molecular weight cationic & anionic polyacrylamide powders for rapid settling',
          'Color Removal Decolorants: Polyamine resins for textile dye and chemical effluent decolourization',
          'Sludge Conditioning Polymers: Formulated for centrifuges, filter press & belt press dewatering'
        ]
      }
    ],
    applications: [
      'RO membrane scaling and biofouling prevention',
      'Boiler internal water conditioning & oxygen scavenging',
      'Open recirculating cooling towers & chillers',
      'Industrial ETP clarifiers & sludge dewatering'
    ],
    whatsappMessage: 'Hi GSR Engineering Solutions, I would like to inquire about your Specialty Water Treatment Chemicals.'
  }
];
