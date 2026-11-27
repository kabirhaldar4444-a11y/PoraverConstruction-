import heroConstructionImg from '../assets/images/hero-construction.jpg';
import leadershipConstructionImg from '../assets/images/leadership-construction.jpg';
import productStructoliteImg from '../assets/images/product-structolite.jpg';
import productThermorenderImg from '../assets/images/product-thermorender.jpg';
import productPrintcreteImg from '../assets/images/product-printcrete.jpg';
import productShielddeckImg from '../assets/images/product-shielddeck.jpg';
import facilityPrefabEuImg from '../assets/images/facility-prefab-eu.jpg';
import facilityHubNaImg from '../assets/images/facility-hub-na.jpg';
import labConstructionTechImg from '../assets/images/lab-construction-tech.jpg';
import sustainabilityConstructionImg from '../assets/images/sustainability-construction.jpg';

export const BRAND_INFO = {
  name: 'STRUCTONOVA',
  groupName: 'STRUCTONOVA Construction Technology Group',
  tagline: 'Construction Technology',
  email: 'engineering@structonova-build.example',
  phoneEU: '+49 9552 980-0',
  phoneNA: '+1 705 555-0194',
  linkedinUrl: 'https://www.linkedin.com',
};

export const HERO_DATA = {
  eyebrowBrand: 'STRUCTONOVA',
  eyebrowSub: 'Construction Technology',
  title: 'Engineered structural concretes, smart mortars, and modern building systems',
  subtitle:
    'The built environment is transforming rapidly. Contractors, precast fabricators, and structural engineers building faster, lighter, and net-zero structures rely on proven construction technology.',
  primaryCta: { label: 'Explore Building Systems', to: '/products' },
  secondaryCta: { label: 'Consult Structural Lab', to: '/contact' },
  heroImage: heroConstructionImg,
  visionBadge: 'Our Vision',
  visionQuote: '“Never stop designing, never stop testing, never stop advancing construction.”',
  visionAuthor: '— Lukas Dennert, Founder & Chief Structural Officer',
  visionCta: { label: 'Discover Our Story', to: '/about' },
  visionImage: leadershipConstructionImg,
  leaders: [
    { name: 'JONAS KRAFFT', role: 'Director of Structural Engineering' },
    { name: 'LUKAS DENNERT', role: 'Founder & CEO' },
    { name: 'MARTIN GEBHARDT', role: 'Director of Precast & Automation' },
  ],
};

export const PRODUCTS_DATA = [
  {
    id: 'structolite',
    slug: 'structolite',
    name: 'STRUCTOLITE®',
    badge: 'Lightweight Structural Concrete',
    shortDesc:
      'When commercial buildings and bridges require major dead-load reduction without sacrificing compressive strength, STRUCTOLITE provides high-yield structural concrete and dry mortar technology with superior thermal performance.',
    fullDesc:
      'STRUCTOLITE® combines engineered cellular aggregates with high-early-strength mineral binders to produce pumpable, self-consolidating lightweight concrete and structural repair mortars compliant with EN 206 and Eurocode 2.',
    image: productStructoliteImg,
    metrics: [
      { label: 'Compressive Class', value: 'LC20/22 – LC50/55' },
      { label: 'Dry Bulk Density', value: '1,150 – 1,680 kg/m³' },
      { label: 'Fire Resistance', value: 'Euroclass A1' },
    ],
    specs: [
      { fraction: 'SL-Slab (0.5 – 4.0 mm)', density: '1,350 kg/m³', crush: '32 N/mm²', thermal: '0.38 W/(m·K)' },
      { fraction: 'SL-Precast (1.0 – 8.0 mm)', density: '1,480 kg/m³', crush: '44 N/mm²', thermal: '0.45 W/(m·K)' },
      { fraction: 'SL-Bridge Deck (2.0 – 12 mm)', density: '1,650 kg/m³', crush: '55 N/mm²', thermal: '0.54 W/(m·K)' },
      { fraction: 'SL-Repair Mortar (0.1 – 1.0 mm)', density: '1,220 kg/m³', crush: '28 N/mm²', thermal: '0.26 W/(m·K)' },
    ],
    benefits: [
      'Cuts structural dead load by up to 35% in multi-story floor slabs and cantilever balconies',
      'Reduces foundation piling requirements and lowers structural steel reinforcement mass',
      'Non-combustible Euroclass A1 concrete matrix engineered for commercial high-rises',
      'High freeze-thaw and de-icing salt resistance for civil infrastructure decks',
    ],
  },
  {
    id: 'thermorender',
    slug: 'thermorender',
    name: 'THERMORENDER®',
    badge: 'Thermal Facade & Envelope Systems',
    shortDesc:
      'Breathable mineral thermal plasters, ETICS basecoats, and lightweight adhesive mortars engineered for rapid mechanical spraying and lifelong building envelope efficiency.',
    fullDesc:
      'THERMORENDER® delivers seamless thermal-bridge mitigation across masonry, precast walls, and heritage renovations. Its mineral matrix eliminates organic foam combustibility while achieving high water-vapor permeability.',
    image: productThermorenderImg,
    metrics: [
      { label: 'Thermal Conductivity', value: '0.062 W/(m·K)' },
      { label: 'Bag Coverage', value: '+40% Yield' },
      { label: 'Vapor Permeability', value: 'µ ≤ 10' },
    ],
    specs: [
      { fraction: 'TR-Insulate Coat (0.25 – 1.5 mm)', density: '310 kg/m³', crush: '2.4 N/mm²', thermal: '0.062 W/(m·K)' },
      { fraction: 'TR-Adhesive C2TE (0.04 – 0.5 mm)', density: '980 kg/m³', crush: '14 N/mm²', thermal: '0.18 W/(m·K)' },
      { fraction: 'TR-Basecoat Reinforce (0.1 – 0.8 mm)', density: '760 kg/m³', crush: '8.5 N/mm²', thermal: '0.14 W/(m·K)' },
    ],
    benefits: [
      'Enables 15 kg ergonomic lightweight sacks matching the wall coverage of 25 kg standard bags',
      'Pumpable through standard site plastering silos with minimal hose wear',
      'Alkaline mineral formulation prevents algae growth and moisture entrapment',
      'Zero combustible polystyrene components on high-rise building facades',
    ],
  },
  {
    id: 'printcrete',
    slug: 'printcrete',
    name: 'PRINTCRETE®',
    badge: '3D Construction Printing Mortars',
    shortDesc:
      'Precision-rheology thixotropic mortars engineered for robotic gantry and articulated-arm 3D concrete printing with instant layer buildability and zero slump collapse.',
    fullDesc:
      'PRINTCRETE® empowers digital fabrication and automated modular wall construction. Its spherical mineral micro-aggregates optimize nozzle extrusion smoothness, rapid green-strength buildability, and integrated wall thermal insulation.',
    image: productPrintcreteImg,
    metrics: [
      { label: 'Max Layer Height', value: '35 mm / pass' },
      { label: 'Open Print Window', value: '45 min' },
      { label: 'Compressive (28d)', value: '42 MPa' },
    ],
    specs: [
      { fraction: 'PC-Gantry 2mm (0.04 – 2.0 mm)', density: '1,620 kg/m³', crush: '42 N/mm²', thermal: '0.41 W/(m·K)' },
      { fraction: 'PC-InsulPrint (0.1 – 2.0 mm)', density: '1,180 kg/m³', crush: '24 N/mm²', thermal: '0.21 W/(m·K)' },
      { fraction: 'PC-RapidForm (0.04 – 1.0 mm)', density: '1,740 kg/m³', crush: '48 N/mm²', thermal: '0.48 W/(m·K)' },
    ],
    benefits: [
      'Low pump pressure prevents hose blockages in continuous robotic extrusion',
      'High interlayer bond strength with minimal cold-joint delamination',
      'Reduces formwork timber waste on complex curved architectural geometries',
      'Compatible with automated accelerator dosing at the print head',
    ],
  },
  {
    id: 'shielddeck',
    slug: 'shielddeck',
    name: 'SHIELDDECK®',
    badge: 'Fire-Rated Acoustic Screed & Panels',
    shortDesc:
      'Multi-layer acoustic floor screeds, bonded leveling fills, and lightweight precast composite floor panels built for timber-hybrid and modular multi-family buildings.',
    fullDesc:
      'SHIELDDECK® solves impact-sound transmission, fire-compartmentation, and floor-leveling challenges in modern timber-concrete hybrid buildings and rapid commercial fit-outs.',
    image: productShielddeckImg,
    metrics: [
      { label: 'Impact Sound ΔLw', value: 'Up to 28 dB' },
      { label: 'Fire Compartmentation', value: 'REI 90 / A1' },
      { label: 'Walkable Cure', value: '12 Hours' },
    ],
    specs: [
      { fraction: 'SD-Bonded Fill (1.0 – 4.0 mm)', density: '380 kg/m³', crush: '1.8 N/mm²', thermal: '0.082 W/(m·K)' },
      { fraction: 'SD-Acoustic Screed (0.25 – 2.0 mm)', density: '890 kg/m³', crush: '12 N/mm²', thermal: '0.16 W/(m·K)' },
    ],
    benefits: [
      'Upgrades historic timber joist floors and CLT decks to modern acoustic standards',
      'Rapid low-moisture curing allows early installation of parquet, stone, or resin finishes',
      'Non-combustible mineral barrier prevents vertical flame and smoke spread',
      'Precision precast panel integration cuts on-site crane cycle times',
    ],
  },
];

export const INDUSTRIES_DATA = [
  {
    slug: 'commercial-high-rise',
    name: 'Commercial High-Rise',
    summary: 'Lightweight floor slabs, fire-safe facade renders, and rapid dry-screed systems.',
    highlights: ['Up to 35% slab weight savings', 'Euroclass A1 non-combustible envelope', 'Faster crane & hoist schedules'],
  },
  {
    slug: 'modular-prefabrication',
    name: 'Modular & Precast Construction',
    summary: 'Factory-cast wall elements, insulated sandwich panels, and volumetric bathroom pods.',
    highlights: ['Lower transport crane loads', 'Integrated thermal breaks', 'Dimensional factory tolerances'],
  },
  {
    slug: '3d-construction-printing',
    name: '3D Construction Printing',
    summary: 'Robotic concrete extrusion systems for housing, architectural facades, and urban furniture.',
    highlights: ['Smooth pump rheology', 'Fast green-strength buildability', 'Zero formwork waste'],
  },
  {
    slug: 'infrastructure-bridges',
    name: 'Bridges & Civil Infrastructure',
    summary: 'High-durability lightweight bridge deck concrete, tunnel linings, and abutment fills.',
    highlights: ['Reduced seismic & dead loads', 'Freeze-thaw durability', 'Long-span rehabilitation'],
  },
  {
    slug: 'timber-hybrid-buildings',
    name: 'Mass Timber & CLT Hybrid',
    summary: 'Acoustic floor screeds and fire-compartment barriers over cross-laminated timber.',
    highlights: ['28 dB impact sound reduction', 'Dry-to-low moisture leveling', 'REI 90 fire rating'],
  },
  {
    slug: 'facade-etics-systems',
    name: 'Facades & Thermal Envelopes',
    summary: 'Mineral insulating plasters, ventilated facade backer boards, and tile adhesives.',
    highlights: ['Vapor-permeable breathability', 'Crack-resistant mineral bond', 'Zero foam fire risk'],
  },
  {
    slug: 'industrial-flooring',
    name: 'Industrial & Logistics Flooring',
    summary: 'Heavy-duty leveling screeds, epoxy composite subfloors, and thermal sub-slab insulation.',
    highlights: ['High point-load stability', 'Rapid return-to-service', 'Seamless flatness tolerances'],
  },
  {
    slug: 'heritage-renovation',
    name: 'Historic Building Renovation',
    summary: 'Ultra-lightweight floor fills and capillary-active lime plasters for heritage structures.',
    highlights: ['Preserves old timber joists', 'Salt & moisture buffering', 'Reversible mineral chemistry'],
  },
  {
    slug: 'residential-housing',
    name: 'Multi-Family Residential',
    summary: 'Acoustic party-wall blocks, radiant heated screeds, and energy-efficient masonry mortars.',
    highlights: ['Superior acoustic privacy', 'Lower heating & cooling demand', 'Ergonomic 15 kg site bags'],
  },
  {
    slug: 'underground-tunnels',
    name: 'Tunneling & Underground Works',
    summary: 'Pumpable annular gap grouts, shotcrete modifiers, and passive fire-protection linings.',
    highlights: ['Low rebound shotcreting', 'High thermal shielding', 'Pumpable over long distances'],
  },
  {
    slug: 'green-certified-builds',
    name: 'LEED & DGNB Green Buildings',
    summary: 'Low-carbon concrete mixes and EPD-verified mineral mortars for net-zero developments.',
    highlights: ['Verified low embodied carbon', 'Recycled mineral content', 'Circular demolition recyclability'],
  },
];

export const APPLICATIONS_DATA = [
  {
    slug: 'tile-adhesive',
    title: 'Large-Format Tile Adhesives',
    shortTitle: 'Lightweight C2TE Tile & Stone Adhesive Systems',
    iconName: 'Layers',
    category: 'Dry Mortars & Finishes',
    summary: 'Increase trowel yield by 40% while preventing vertical slip on heavy porcelain and stone slabs.',
    details:
      'STRUCTOLITE® and THERMORENDER® fine fractions deliver creamy workability, high open time, and EN 12004 C2TE S1/S2 deformable bond strength for commercial interiors and facades.',
  },
  {
    slug: 'plaster',
    title: 'Thermal & Acoustic Plasters',
    shortTitle: 'Insulating Mineral Facade & Interior Renders',
    iconName: 'PaintBucket',
    category: 'Building Envelope',
    summary: 'Eliminate thermal bridges and damp condensation with breathable, machine-sprayable plasters.',
    details:
      'Engineered cellular mineral granules reduce thermal conductivity down to 0.062 W/(m·K) while resisting cracking across mixed masonry and concrete substrates.',
  },
  {
    slug: '3d-printing',
    title: '3D Concrete Printing',
    shortTitle: 'Robotic Extrusion Mortars for Automated Walls',
    iconName: 'Box',
    category: 'Construction Robotics',
    summary: 'Achieve crisp layer stacking, low pump pressure, and zero slump deformation in digital construction.',
    details:
      'PRINTCRETE® balances fast thixotropic recovery with controlled hydration kinetics for gantry and articulated-arm construction printers.',
  },
  {
    slug: 'panels',
    title: 'Precast Sandwich Panels',
    shortTitle: 'Insulated Precast Concrete Wall & Facade Elements',
    iconName: 'LayoutGrid',
    category: 'Modular & Precast',
    summary: 'Cut panel crane weight by up to 40% while meeting strict thermal and Class A1 fire codes.',
    details:
      'Factory-cast carrier boards and insulated wall panels benefit from uniform aggregate dispersion, tight dimensional tolerances, and reduced transport costs.',
  },
  {
    slug: 'construction-chemicals',
    title: 'Structural Repair Mortars',
    shortTitle: 'High-Build Concrete Patching & Spall Restoration',
    iconName: 'FlaskConical',
    category: 'Dry Mortars & Finishes',
    summary: 'Apply thick overhead and vertical repair layers in a single pass without sagging.',
    details:
      'Low-density mineral fillers reduce shrinkage stress and enhance carbonation resistance in bridges, parking decks, and industrial concrete columns.',
  },
  {
    slug: 'floor-structures-screeds',
    title: 'Acoustic Floor Screeds',
    shortTitle: 'Lightweight Bonded Leveling & Screed Systems',
    iconName: 'AlignJustify',
    category: 'Flooring & Acoustics',
    summary: 'Combine thermal insulation, pipe-routing encapsulation, and 28 dB impact sound damping.',
    details:
      'SHIELDDECK® pumps smoothly up to 150 m in high-rise renovations and creates flat, rapid-cure subfloors over timber or concrete.',
  },
  {
    slug: 'fire-retardant-fire-protection',
    title: 'Passive Fire Barriers',
    shortTitle: 'Class A1 Structural Fireproofing & Shaft Seals',
    iconName: 'Flame',
    category: 'Safety & Structural',
    summary: 'Protect structural steel beams, service shafts, and timber ceilings against extreme fire exposure.',
    details:
      'Inorganic mineral boards and sprayable fire-protection plasters resist temperatures above 1,000 °C without emitting toxic smoke.',
  },
  {
    slug: 'lightweight-concrete',
    title: 'Structural Lightweight Concrete',
    shortTitle: 'Pumpable LC20–LC50 Concrete for Slabs & Decks',
    iconName: 'Building2',
    category: 'Safety & Structural',
    summary: 'Achieve longer structural spans and lighter bridge decks with engineered aggregate packing.',
    details:
      'Reduces dead load on columns and foundations while maintaining high compressive strength and frost-deicing durability.',
  },
  {
    slug: 'precast-staircases',
    title: 'Precast Core & Stair Modules',
    shortTitle: 'Lightweight Architectural Concrete Stair & Pod Castings',
    iconName: 'Cpu',
    category: 'Modular & Precast',
    summary: 'Simplify crane rigging and site assembly for multi-story modular residential towers.',
    details:
      'Controlled bulk density allows larger precast modules to be lifted safely with standard tower cranes.',
  },
  {
    slug: 'roof-slope-insulation',
    title: 'Roof Slope & Tapered Fills',
    shortTitle: 'Drainage-Sloped Lightweight Concrete Roof Decks',
    iconName: 'CircleDot',
    category: 'Building Envelope',
    summary: 'Form seamless, fireproof drainage slopes on flat commercial roofs prior to waterproofing.',
    details:
      'Pumpable lightweight concrete creates monolithic tapered insulation without joints, air gaps, or wind-uplift vulnerabilities.',
  },
  {
    slug: 'bridge-abutment-fills',
    title: 'Geotechnical & Bridge Fills',
    shortTitle: 'Low-Load Backfill Over Soft Soils & Culverts',
    iconName: 'Anchor',
    category: 'Safety & Structural',
    summary: 'Relieve lateral earth pressure behind retaining walls, bridge abutments, and buried utilities.',
    details:
      'Draining, frost-resistant cellular aggregate fills reduce settlement on soft ground by up to 70% compared to crushed stone.',
  },
  {
    slug: 'dry-mortar',
    title: 'Masonry & Bedding Mortars',
    shortTitle: 'Thermal-Break Thin-Bed & Insulation Block Mortars',
    iconName: 'Package',
    category: 'Dry Mortars & Finishes',
    summary: 'Eliminate mortar-joint heat loss in precision clay, AAC, and concrete block walls.',
    details:
      'Delivers continuous wall U-values and faster mason productivity with lighter job-site handling.',
  },
];

export const ABOUT_PILLARS = [
  {
    id: 'company',
    title: 'The Company',
    desc: 'STRUCTONOVA Construction Technology Group is a European-North American engineering specialist advancing lightweight concrete, precast systems, and digital mortar automation.',
    to: '/about',
    cta: 'About STRUCTONOVA',
    iconName: 'Building',
  },
  {
    id: 'sustainability',
    title: 'Low-Carbon Materials & EPDs',
    desc: 'Recycled mineral aggregates, SCM-optimized cementitious binders, and verified Environmental Product Declarations cutting embodied building carbon.',
    to: '/sustainability',
    cta: 'Sustainability Metrics',
    iconName: 'Leaf',
  },
  {
    id: 'research',
    title: 'Construction R&D Center',
    desc: 'Our structural and concrete testing laboratory partners with contractors, precast plants, and architects to validate EN/ASTM mix designs.',
    to: '/research',
    cta: 'Explore R&D Lab',
    iconName: 'Microscope',
  },
];

export const LOCATIONS_DATA = [
  {
    id: 'hq',
    title: 'Engineering Headquarters',
    city: 'Schlüsselfeld, Germany',
    type: 'Corporate HQ & Structural Testing Center',
    address: 'Bauwerkstraße 18, 96132 Schlüsselfeld, Germany',
    description:
      'Central structural engineering hub, automated dry-mortar pilot plant, and accredited concrete compression & thermal laboratory.',
    image: facilityPrefabEuImg,
    coords: { x: 52, y: 31 },
  },
  {
    id: 'plant-de-1',
    title: 'Precast & Silo Campus Europe I',
    city: 'Schlüsselfeld, Germany',
    type: 'Automated Batching & Solar Facility',
    address: 'Werkstraße 4, 96132 Schlüsselfeld, Germany',
    description:
      'High-capacity aggregate expansion and bulk silo loading terminal powered by rooftop solar arrays and kiln waste-heat recovery.',
    image: sustainabilityConstructionImg,
    coords: { x: 54, y: 34 },
  },
  {
    id: 'plant-de-2',
    title: '3D Print & Mortar Center Europe II',
    city: 'Postbauer-Heng, Germany',
    type: 'Digital Construction & Fine Mortar Plant',
    address: 'Am Betonwerk 9, 92353 Postbauer-Heng, Germany',
    description:
      'Dedicated blending lines for PRINTCRETE® 3D-printable mortars, acoustic screed systems, and facade basecoats.',
    image: labConstructionTechImg,
    coords: { x: 55, y: 37 },
  },
  {
    id: 'plant-na',
    title: 'North America Prefab & Logistics Hub',
    city: 'Innisfil, Ontario, Canada',
    type: 'North American Manufacturing & Supply Hub',
    address: '240 Commerce Park Drive, Innisfil, ON L9S 0C4, Canada',
    description:
      'Serving commercial contractors, precast fabricators, and bridge rehabilitation projects across Canada and the United States.',
    image: facilityHubNaImg,
    coords: { x: 25, y: 34 },
  },
];

export const NEWS_DATA = [
  {
    slug: 'embodied-carbon-reduction-concrete',
    category: 'Sustainability',
    date: '19.11.2026',
    title: 'Cutting Embodied Carbon in Multi-Story Concrete Slabs by 34%',
    excerpt:
      'How STRUCTOLITE® lightweight structural concrete pairs with low-clinker SCM binders to slash foundation loads and EPD carbon metrics.',
    image: sustainabilityConstructionImg,
    body: [
      'Structural floor slabs typically represent over half of a commercial building’s embodied carbon footprint. By reducing slab dead load by 30–35%, engineers can downsize columns, shear walls, and deep foundation piles simultaneously.',
      'Field data from 2026 European commercial builds confirms that combining STRUCTOLITE® cellular aggregates with supplementary cementitious materials achieves a verified 34% cradle-to-gate carbon reduction.',
    ],
  },
  {
    slug: 'ecovadis-silver-construction-2026',
    category: 'Certification',
    date: '04.11.2026',
    title: 'STRUCTONOVA Earns Silver Medal in 2026 EcoVadis Construction Audit',
    excerpt:
      'Independent ESG assessment ranks our European and North American manufacturing sites in the top 15% of building-material producers.',
    image: facilityPrefabEuImg,
    body: [
      'The 2026 EcoVadis rating evaluates kiln energy efficiency, circular recycled mineral intake, workplace safety, and transparent supply-chain governance.',
      'Ongoing investments in ISO 50001 thermal heat recovery and rooftop solar arrays across our batching silos drove significant gains in environmental scoring.',
    ],
  },
  {
    slug: 'robotic-3d-concrete-expo',
    category: 'Construction Tech',
    date: '21.10.2026',
    title: 'Live Robotic 3D Concrete Wall Printing Showcase in North America',
    excerpt:
      'Automated gantry extrusion of insulated double-wythe structural wall modules using PRINTCRETE® thixotropic mortar.',
    image: productPrintcreteImg,
    body: [
      'At this year’s Automated Construction Expo, STRUCTONOVA demonstrated continuous 3.2-meter wall printing without external formwork using PRINTCRETE® InsulPrint.',
      'Real-time inline moisture and pressure telemetry ensured uniform bead geometry and an R-22 thermal wall assembly ready for crane placement.',
    ],
  },
  {
    slug: 'timber-hybrid-acoustic-screeds',
    category: 'Engineering',
    date: '08.10.2026',
    title: 'Acoustic & Fire Detailing for Mass Timber-Concrete Hybrid Floors',
    excerpt:
      'Engineering guide to achieving 28 dB impact sound attenuation and REI 90 fire compartmentation on CLT floor plates.',
    image: productShielddeckImg,
    body: [
      'Mass timber developers frequently face low-frequency footfall noise challenges on long-span CLT decks. SHIELDDECK® bonded mineral screeds add targeted damping mass without overloading timber beams.',
      'Our lab report details full-scale acoustic chamber results and fast-track 12-hour walkability schedules for modular job sites.',
    ],
  },
  {
    slug: 'high-rise-pumpable-lightweight-concrete',
    category: 'Infrastructure',
    date: '22.09.2026',
    title: 'High-Pressure Pumping of Lightweight Concrete Above 180 Meters',
    excerpt:
      'Maintaining air-void stability and zero aggregate segregation during vertical tower pumping operations.',
    image: heroConstructionImg,
    body: [
      'Pumping lightweight concrete up 45 floors requires precise aggregate moisture conditioning and graded fine-particle packing.',
      'STRUCTOLITE® mixes recorded zero line blockages and consistent LC35/38 cylinder strengths across a 28,000 m² commercial tower pour.',
    ],
  },
  {
    slug: 'automated-precast-yard-expansion',
    category: 'Facilities',
    date: '05.09.2026',
    title: 'Expanding North American Modular & Precast Supply Capacity',
    excerpt:
      'New automated silo loading and moisture-controlled aggregate bays at our Innisfil, Ontario hub.',
    image: facilityHubNaImg,
    body: [
      'To meet surging demand from North American precast wall fabricators and commercial contractors, our Innisfil facility added twin climate-controlled storage silos and rapid flatbed dispatch bays.',
      'Regional contractors now benefit from 48-hour bulk delivery across Ontario, Quebec, and the Great Lakes corridor.',
    ],
  },
];

export const CERTIFICATIONS_DATA = [
  {
    code: 'ISO 9001:2015',
    title: 'Construction Quality System',
    desc: 'Strict EN 13055 / ASTM C330 aggregate grading, moisture control, and batch-level compression traceability.',
  },
  {
    code: 'ISO 14001:2015',
    title: 'Environmental Management',
    desc: 'Closed-loop wash-water recycling, baghouse dust capture, and zero-waste mineral return streams.',
  },
  {
    code: 'ISO 50001:2018',
    title: 'Kiln & Plant Energy Efficiency',
    desc: 'Continuous thermal recovery monitoring across rotary kilns, automated batching towers, and solar arrays.',
  },
  {
    code: 'EN 13501-1 A1',
    title: 'Non-Combustible Fire Class',
    desc: 'Certified Euroclass A1 mineral safety across structural concretes, facade renders, and acoustic floor screeds.',
  },
];

export const TIMELINE_DATA = [
  {
    year: '1984',
    title: 'Founding of Lightweight Mineral Engineering',
    desc: 'Pioneered rotary-kiln cellular mineral aggregates in Franconia, Germany to replace heavy quarry sand in construction mortars.',
  },
  {
    year: '1997',
    title: 'Schlüsselfeld Batching & Testing Campus',
    desc: 'Opened the flagship automated manufacturing plant and structural concrete laboratory in Schlüsselfeld.',
  },
  {
    year: '2008',
    title: 'North American Precast Hub',
    desc: 'Commissioned the Innisfil, Ontario facility to supply North American precast plants, dry-mix blenders, and bridge contractors.',
  },
  {
    year: '2016',
    title: 'Facade & Acoustic System Expansion',
    desc: 'Launched dedicated THERMORENDER® and SHIELDDECK® formulation lines for zero-foam fire-safe building envelopes.',
  },
  {
    year: '2022',
    title: 'PRINTCRETE® 3D Construction Lab',
    desc: 'Installed robotic gantry concrete printing cells to validate pumpable thixotropic mortars for automated homebuilding.',
  },
  {
    year: '2026',
    title: '34% Verified Embodied Carbon Cut',
    desc: 'Achieved 2026 EcoVadis Silver status alongside full EPD coverage for low-carbon structural concrete systems.',
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Building Systems',
    links: [
      { label: 'STRUCTOLITE® Concrete', to: '/products/structolite' },
      { label: 'THERMORENDER® Facades', to: '/products/thermorender' },
      { label: 'PRINTCRETE® 3D Printing', to: '/products/printcrete' },
      { label: 'SHIELDDECK® Floor Screeds', to: '/products/shielddeck' },
      { label: 'All Systems Overview', to: '/products' },
    ],
  },
  {
    title: 'Applications',
    links: [
      { label: 'Tile Adhesives', to: '/applications/tile-adhesive' },
      { label: 'Thermal Plasters', to: '/applications/plaster' },
      { label: '3D Concrete Printing', to: '/applications/3d-printing' },
      { label: 'Precast Sandwich Panels', to: '/applications/panels' },
      { label: 'Acoustic Floor Screeds', to: '/applications/floor-structures-screeds' },
      { label: 'Lightweight Concrete', to: '/applications/lightweight-concrete' },
      { label: 'Roof Slope Insulation', to: '/applications/roof-slope-insulation' },
      { label: 'All Applications', to: '/applications' },
    ],
  },
  {
    title: 'Construction Sectors',
    links: [
      { label: 'Commercial High-Rise', to: '/industries/commercial-high-rise' },
      { label: 'Modular & Precast', to: '/industries/modular-prefabrication' },
      { label: '3D Construction Printing', to: '/industries/3d-construction-printing' },
      { label: 'Bridges & Infrastructure', to: '/industries/infrastructure-bridges' },
      { label: 'Mass Timber Hybrid', to: '/industries/timber-hybrid-buildings' },
      { label: 'Facades & Envelopes', to: '/industries/facade-etics-systems' },
      { label: 'LEED & DGNB Builds', to: '/industries/green-certified-builds' },
      { label: 'All Sectors', to: '/industries' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About STRUCTONOVA', to: '/about' },
      { label: 'Low-Carbon Construction', to: '/sustainability' },
      { label: 'Construction R&D Lab', to: '/research' },
      { label: 'Engineering News', to: '/news' },
      { label: 'Contact & Mix Support', to: '/contact' },
    ],
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'High-Rise Structural Concrete & Tower Crane Site',
    category: 'Projects',
    image: heroConstructionImg,
  },
  {
    id: 'g2',
    title: 'Hydraulic Concrete Cube Compression Testing Lab',
    category: 'R&D',
    image: labConstructionTechImg,
  },
  {
    id: 'g3',
    title: 'Robotic 3D Concrete Wall Extrusion Cell',
    category: 'Automation',
    image: productPrintcreteImg,
  },
  {
    id: 'g4',
    title: 'Schlüsselfeld Precast & Silo Manufacturing Campus',
    category: 'Facilities',
    image: facilityPrefabEuImg,
  },
  {
    id: 'g5',
    title: 'Modular Precast Concrete Wall Assembly',
    category: 'Sustainability',
    image: sustainabilityConstructionImg,
  },
  {
    id: 'g6',
    title: 'Innisfil North America Prefabrication Hub',
    category: 'Facilities',
    image: facilityHubNaImg,
  },
];

export const FAQ_ITEMS = [
  {
    q: 'How much dead load can STRUCTOLITE® save in multi-story concrete slabs?',
    a: 'Depending on target compressive class (LC20/22 to LC50/55), STRUCTOLITE® lowers concrete dry bulk density by 25–35%, enabling thinner structural foundations and longer clear spans.',
  },
  {
    q: 'Are THERMORENDER® facade plasters compatible with automated site silo pumps?',
    a: 'Yes. All THERMORENDER® dry-mortar blends are formulated with spherical mineral grains that pump smoothly through standard plastering machines with reduced rotor-stator wear.',
  },
  {
    q: 'What layer height and open time does PRINTCRETE® support for 3D concrete printing?',
    a: 'Standard PRINTCRETE® mixes achieve 25–35 mm layer height per pass with a 45-minute open printing window and 42 MPa 28-day compressive strength.',
  },
  {
    q: 'Do you provide concrete trial mixes and EN/ASTM test certificates?',
    a: 'Yes. Our construction R&D laboratory prepares custom slump, compressive cylinder, thermal conductivity, and acoustic test reports alongside 25 kg site-trial sacks.',
  },
];
