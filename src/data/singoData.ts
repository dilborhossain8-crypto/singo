export interface StrategicGoal {
  number: string;
  title: string;
  description: string;
}

export interface SubsidiaryMetric {
  label: string;
  value: string;
  context: string;
}

export interface Subsidiary {
  slug: string;
  name: string;
  shortName: string;
  sector: string;
  established: string;
  location: string;
  tagline: string;
  summary: string;
  fullOverview: string;
  vision: string;
  mission: string;
  goals: StrategicGoal[];
  highlights: string[];
  metrics: SubsidiaryMetric[];
  registrations: string[];
  synergyNote: string;
  image: string;
  imageAlt: string;
  leadDirector: string;
}

export interface Director {
  name: string;
  role: string;
  qualification: string;
  activeSince: string;
  bio: string;
  focusAreas: string[];
  portrait: string;
  portraitAlt: string;
}

export interface CatalogProduct {
  id: string;
  subsidiarySlug: 'singo-food' | 'singo-agro';
  entityName: string;
  name: string;
  category: string;
  packFormat: string;
  moq: string;
  supplyFrequency: string;
  description: string;
}

export interface HealthcareServiceItem {
  id: string;
  department: string;
  title: string;
  turnaround: string;
  description: string;
}

export interface EpcGalleryProject {
  id: string;
  title: string;
  category: string;
  location: string;
  scope: string;
  image: string;
  imageAlt: string;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  entity: string;
}

export const CORPORATE_INFO = {
  groupName: 'Singo Group',
  tagline:
    'Integrated civil infrastructure, sustainable agribusiness, clean bio-energy, and regional healthcare across Assam and Northeast India.',
  overview:
    'Singo Group is a diversified, multi-sector enterprise headquartered in Assam, India, with integrated operations spanning civil engineering and infrastructure, dairy and food processing, modern poultry agribusiness, renewable energy (Compressed Bio-Gas), and healthcare. Grounded in disciplined engineering execution and sustainable rural-industrial development, the Group delivers end-to-end value across Northeast India.',
  vision:
    'To build resilient infrastructure, sustainable food systems, and clean energy ecosystems that drive long-term economic self-reliance across Assam and Northeast India.',
  mission:
    'To execute projects with engineering rigor, regulatory compliance, and operational efficiency while creating scalable employment and value-chain partnerships in every sector we serve.',
  corporateOffice: {
    label: 'Corporate Office',
    address: 'H no-1A, 2nd Floor, Namghar Path, Khanapara, Guwahati, Assam, India',
    city: 'Guwahati, Assam',
  },
  registeredOffice: {
    label: 'Registered Office',
    address: 'H no 63, Ahmedpur, Bhawraguri, Gossaigaon, Dist. Kokrajhar, Assam',
    city: 'Kokrajhar, Assam',
  },
  digital: {
    website: 'www.singo.co.in',
    webmail: 'Zoho Mail (singo.co.in)',
    webmailUrl:
      'https://accounts.zoho.in/signin?servicename=VirtualOffice&portal_id=60021546723&hide_signup=true&hide_title=true&serviceurl=https%3A%2F%2Fmail.zoho.in%2F%3Flogin%3Dtrue%26Requested_Domain%3Dsingo.co.in',
    foodErpUrl: 'https://singo-dairy-erp-1.ai.studio/',
    engineeringErpUrl: 'https://singo-engineering-erp.ai.studio/',
    email: 'info@singo.co.in',
    phone: '+91 8638279804',
  },
  heroImage: '/src/assets/images/hero_singo_infrastructure_1797522972116.jpg',
};

export const SUBSIDIARIES: Subsidiary[] = [
  {
    slug: 'singo-engineering',
    name: 'Singo Engineering India Pvt. Ltd.',
    shortName: 'Singo Engineering',
    sector: 'Civil Engineering & EPC Construction',
    established: 'Operating since 2018 (roots from 2008)',
    location: 'Guwahati & Kokrajhar, Assam',
    tagline: 'Turnkey civil works, structural engineering, and durable public-private infrastructure across Northeast India.',
    summary:
      'Flagship construction arm operating since 2018; executes public and private civil works, structural builds, and turnkey infrastructure projects.',
    fullOverview:
      'Building upon civil construction operations initiated in 2008, Singo Engineering India Pvt. Ltd. was formally incorporated in 2018 as the flagship Engineering, Procurement, and Construction (EPC) arm of Singo Group. The company specializes in public works, structural concrete builds, institutional facilities, and industrial campus civil engineering engineered specifically for the terrain, seismic profile, and monsoon conditions of Assam and Northeast India.',
    vision:
      'To be Northeast India’s most dependable civil engineering and EPC partner, setting benchmarks in structural integrity, timely project delivery, and sustainable construction practices.',
    mission:
      'To deliver public and private infrastructure assets through disciplined project management, qualified engineering supervision, and strict adherence to quality and safety standards.',
    goals: [
      {
        number: '01.',
        title: 'Turnkey Public & Institutional EPC',
        description:
          'Expand execution capacity across bridges, arterial roads, drainage networks, and multi-storey institutional buildings throughout Assam.',
      },
      {
        number: '02.',
        title: 'In-House Group Infrastructure Delivery',
        description:
          'Serve as the dedicated civil engineering backbone for Singo Group’s greenfield facilities, including the 5-acre CBG plant at Naisapur, dairy barns, and medical centers.',
      },
      {
        number: '03.',
        title: 'Zero-Defect Site Quality & Safety',
        description:
          'Enforce standardized material testing, structural QA/QC protocols, and zero-incident site safety compliance across every active work site.',
      },
      {
        number: '04.',
        title: 'Regional Skilled Employment',
        description:
          'Develop and retain local civil engineers, site supervisors, and skilled construction technicians across Lower and Central Assam.',
      },
    ],
    highlights: [
      'Public & private civil infrastructure execution',
      'Structural RCC builds and industrial site development',
      'Turnkey EPC delivery tailored to Northeast seismic & monsoon standards',
      'Over a decade of continuous field leadership since 2014',
    ],
    metrics: [
      { label: 'Corporate Incorporation', value: '2018', context: 'Formalized EPC entity' },
      { label: 'Operational Heritage', value: '2008', context: 'Civil works origin in Assam' },
      { label: 'Core Delivery Model', value: 'Turnkey EPC', context: 'Design, civil & structural' },
      { label: 'Service Footprint', value: 'Northeast India', context: 'Public & industrial works' },
    ],
    registrations: ['Ministry of Corporate Affairs (Pvt. Ltd.)', 'GST Registered', 'Udyam MSME'],
    synergyNote:
      'Executes civil foundation, anaerobic digester civil works, and structural steel-concrete campus construction for Singo Renewal Energy, Singo Food Industries, and Singo Healthcare.',
    image: '/src/assets/images/singo_engineering_epc_1797522973801.jpg',
    imageAlt: 'Civil engineers reviewing structural blueprints on an active bridge and infrastructure construction site in Assam',
    leadDirector: 'Dilbor Hossain',
  },
  {
    slug: 'singo-food',
    name: 'Singo Food Industries Pvt. Ltd.',
    shortName: 'Singo Food Industries',
    sector: 'Dairy Farming & Food Processing',
    established: 'Established 2022',
    location: 'Assam, India',
    tagline: 'High-yield Holstein Friesian dairy operations and hygienic value-added dairy processing for regional nutrition.',
    summary:
      'Established in 2022; operates a 200-cow Holstein Friesian (HF) dairy farm and value-added dairy product manufacturing.',
    fullOverview:
      'Established in 2022, Singo Food Industries Pvt. Ltd. anchors the Group’s nutrition and agribusiness portfolio. Operating a structured 200-cow Holstein Friesian (HF) commercial dairy farm, the company integrates modern herd nutrition, cold-chain milk handling, and hygienic stainless-steel processing to supply fresh milk and value-added dairy products across regional markets while anchoring circular bio-waste utilization.',
    vision:
      'To build an integrated, self-reliant dairy and food processing ecosystem in Assam that raises regional milk productivity, food safety standards, and rural farmer incomes.',
    mission:
      'To operate science-led dairy farming and modern food processing facilities under zero-defect hygiene standards while closing the agricultural loop through renewable waste-to-energy integration.',
    goals: [
      {
        number: '01.',
        title: 'High-Efficiency Dairy Herd Management',
        description:
          'Maintain optimal herd health, balanced fodder rations, and veterinary oversight across our 200-cow Holstein Friesian (HF) farm.',
      },
      {
        number: '02.',
        title: 'Value-Added Dairy Product Portfolio',
        description:
          'Scale hygienic pasteurized milk, paneer, curd, and cultured dairy processing to serve urban and semi-urban retail corridors in Assam.',
      },
      {
        number: '03.',
        title: 'MSME ZED-Pledge Manufacturing Discipline',
        description:
          'Uphold Zero Defect Zero Effect (ZED) practices adopted in 2025 across cleaning-in-place (CIP), packaging, and cold-chain logistics.',
      },
      {
        number: '04.',
        title: 'Circular Feedstock Synergy',
        description:
          'Supply continuous cattle dung feedstock directly to Singo Renewal Energy’s 3.0 TPD CBG plant while utilizing organic FOM/LFOM manure for fodder cultivation.',
      },
    ],
    highlights: [
      '200-cow Holstein Friesian (HF) commercial dairy farm',
      'Hygienic stainless-steel milk chilling and processing line',
      'Value-added dairy manufacturing & regional cold-chain distribution',
      'MSME ZED-Pledge aligned zero-defect processing practices',
    ],
    metrics: [
      { label: 'Dairy Herd Scale', value: '200 Cows', context: 'Holstein Friesian (HF)' },
      { label: 'Established', value: '2022', context: 'Dairy & food processing arm' },
      { label: 'Quality Standard', value: 'ZED-Pledge', context: 'Ministry of MSME (2025)' },
      { label: 'Circular Output', value: 'CBG Feedstock', context: 'Supplies bio-digester input' },
    ],
    registrations: ['Ministry of MSME ZED-Pledge (2025)', 'Udyam MSME', 'GST Registered'],
    synergyNote:
      'Forms the biological anchor of Singo Group’s circular economy—supplying consistent organic cattle manure feedstock to Singo Renewal Energy Pvt. Ltd. and receiving nutrient-rich fermented organic manure for green fodder crops.',
    image: '/src/assets/images/singo_food_dairy_1797522973702.jpg',
    imageAlt: 'Modern Holstein Friesian dairy barn alongside stainless steel hygienic milk processing lines',
    leadDirector: 'Dilbor Hossain & Md Foyzal Hoque',
  },
  {
    slug: 'singo-agro',
    name: 'Singo Agro Industries Pvt. Ltd.',
    shortName: 'Singo Agro Industries',
    sector: 'Modern Poultry Layer Farming & Agribusiness',
    established: 'Incorporated July 2026',
    location: 'Assam, India',
    tagline: 'Automated commercial layer poultry farming and resilient protein supply chains across Northeast India.',
    summary:
      'Incorporated in July 2026; focuses on high-efficiency commercial layer poultry farming and integrated agricultural supply chains.',
    fullOverview:
      'Incorporated in July 2026, Singo Agro Industries Pvt. Ltd. addresses Northeast India’s structural demand for locally produced, reliable protein and organized agricultural logistics. By deploying ventilated modern layer housing, automated feeding and watering systems, and strict biosecurity protocols, the company reduces regional dependency on external supply chains while creating backward linkages with local maize and grain farmers.',
    vision:
      'To transform commercial poultry farming and agricultural supply chains in Assam into a modern, biosecure, and locally self-sufficient nutrition engine.',
    mission:
      'To combine automated layer-house infrastructure, scientific feed management, and farmer procurement networks to deliver consistent daily egg supply and agribusiness value.',
    goals: [
      {
        number: '01.',
        title: 'Commercial Layer Infrastructure Scale-Up',
        description:
          'Establish climate-ventilated commercial layer sheds engineered for high feed-conversion efficiency and consistent daily production.',
      },
      {
        number: '02.',
        title: 'Strict Biosecurity & Flock Health',
        description:
          'Implement controlled access, vaccination schedules, and automated sanitation protocols to safeguard flock productivity year-round.',
      },
      {
        number: '03.',
        title: 'Local Feed & Grain Procurement',
        description:
          'Partner with regional cultivators in Kokrajhar and neighboring districts to source maize, broken rice, and agricultural inputs.',
      },
      {
        number: '04.',
        title: 'Integrated Agro-Waste Valorization',
        description:
          'Channel poultry litter and organic residues into group composting and bio-energy streams for zero-waste farm operations.',
      },
    ],
    highlights: [
      'High-efficiency commercial poultry layer farming',
      'Automated feed distribution and climate-ventilated housing',
      'Integrated regional agricultural & grain procurement network',
      'Biosecure farm management and wholesale distribution',
    ],
    metrics: [
      { label: 'Incorporation', value: 'Jul 2026', context: 'Poultry & agribusiness entity' },
      { label: 'Farming Model', value: 'Layer Poultry', context: 'Automated commercial sheds' },
      { label: 'Supply Focus', value: 'Regional Grid', context: 'Assam & Northeast markets' },
      { label: 'Waste Loop', value: 'Zero-Waste', context: 'Organic manure integration' },
    ],
    registrations: ['Ministry of Corporate Affairs (Pvt. Ltd.)', 'Udyam MSME', 'GST Registered'],
    synergyNote:
      'Works alongside Singo Food Industries to expand regional protein output while feeding nutrient-rich poultry litter into Singo Renewal Energy’s organic manure and biogas ecosystem.',
    image: '/src/assets/images/singo_agro_poultry_1797522972968.jpg',
    imageAlt: 'Clean modern automated commercial layer poultry farming facility with bright ventilation',
    leadDirector: 'Dilbor Hossain',
  },
  {
    slug: 'singo-renewable-energy',
    name: 'Singo Renewal Energy Pvt. Ltd.',
    shortName: 'Singo Renewal Energy',
    sector: 'Compressed Bio-Gas (CBG) & Organic Manure',
    established: 'Flagship Initiative 2026–Present',
    location: 'Naisapur, Srirampur, Dist. Kokrajhar, Assam',
    tagline: '3.0 TPD Greenfield CBG & FOM/LFOM facility turning dairy and agro-biomass into clean fuel and organic fertilizer.',
    summary:
      'Developing a Greenfield CBG & FOM/LFOM facility at Naisapur, Srirampur, Assam under GOBARdhan Scheme 2026 & Assam CBG Policy 2026.',
    fullOverview:
      'Singo Renewal Energy Pvt. Ltd. spearheads the Group’s flagship clean energy initiative: the 3.0 Tonnes Per Day (TPD) Greenfield Compressed Bio-Gas (CBG) and Fermented Organic Manure (FOM/LFOM) Project situated on a dedicated 5-acre campus at Naisapur, Srirampur, Assam. Developed under the national GOBARdhan Scheme 2026 and Assam CBG Policy 2026, the facility utilizes captive feedstock from the Group’s 200-cow dairy farm alongside regional agri-biomass to generate vehicular-grade bio-CNG and soil-restoring organic manure.',
    vision:
      'To pioneer scalable rural clean-energy infrastructure in Assam by converting agricultural and livestock waste into commercially viable Compressed Bio-Gas and certified organic manure.',
    mission:
      'To commission and operate high-uptime anaerobic digestion and gas-purification plants aligned with national decarbonization goals, Assam CBG Policy 2026, and circular rural partnerships.',
    goals: [
      {
        number: '01.',
        title: 'Commission 3.0 TPD Greenfield CBG Plant',
        description:
          'Complete civil, mechanical, anaerobic digester, and gas-upgradation systems across the 5-acre Naisapur, Srirampur campus.',
      },
      {
        number: '02.',
        title: 'FOM & LFOM Organic Fertilizer Production',
        description:
          'Process digester slurry into high-grade Fermented Organic Manure (FOM) and Liquid FOM (LFOM) to boost sustainable soil health across Assam farms.',
      },
      {
        number: '03.',
        title: 'National GOBARdhan & Policy Alignment',
        description:
          'Maintain complete regulatory compliance with Startup India, Udyam MSME, GST, GOBARdhan Scheme 2026, and Assam CBG Policy 2026.',
      },
      {
        number: '04.',
        title: 'Captive & Community Feedstock Network',
        description:
          'Integrate daily dairy farm feedstock from Singo Food Industries with rural biomass aggregation from Kokrajhar farming clusters.',
      },
    ],
    highlights: [
      '3.0 TPD Greenfield Compressed Bio-Gas (CBG) design capacity',
      '5-acre dedicated industrial campus at Naisapur, Srirampur, Assam',
      'Dual output: Vehicular-grade CBG & FOM/LFOM organic manure',
      'Registered under Startup India, Udyam MSME, GST & GOBARdhan Portal',
    ],
    metrics: [
      { label: 'Plant Capacity', value: '3.0 TPD', context: 'Compressed Bio-Gas output' },
      { label: 'Facility Footprint', value: '5 Acres', context: 'Naisapur, Srirampur, Assam' },
      { label: 'Co-Products', value: 'FOM / LFOM', context: 'Fermented Organic Manure' },
      { label: 'Policy Framework', value: 'GOBARdhan 2026', context: '& Assam CBG Policy 2026' },
    ],
    registrations: [
      'Startup India Registered',
      'National GOBARdhan Portal',
      'Assam CBG Policy 2026 Aligned',
      'Udyam MSME & GST Registered',
    ],
    synergyNote:
      'Constructed with civil engineering support from Singo Engineering India Pvt. Ltd. and powered by biological feedstock from Singo Food Industries Pvt. Ltd. and Singo Agro Industries Pvt. Ltd.',
    image: '/src/assets/images/singo_renewable_cbg_1797522975029.jpg',
    imageAlt: 'Greenfield Compressed Bio-Gas plant with anaerobic digester domes and stainless steel gas purification unit in Assam',
    leadDirector: 'Md Foyzal Hoque & Dilbor Hossain',
  },
  {
    slug: 'singo-healthcare',
    name: 'Singo Healthcare Pvt. Ltd.',
    shortName: 'Singo Healthcare',
    sector: 'Healthcare Services & Medical Infrastructure',
    established: 'Incorporated January 2026',
    location: 'Assam, India',
    tagline: 'Accessible regional diagnostic services, clinical care delivery, and modern medical infrastructure in Assam.',
    summary:
      'Incorporated in January 2026; dedicated to expanding accessible regional healthcare delivery and diagnostic/medical facilities.',
    fullOverview:
      'Incorporated in January 2026, Singo Healthcare Pvt. Ltd. reflects Singo Group’s commitment to essential social infrastructure across Assam. Designed to bridge regional disparities in timely diagnostics and primary-to-secondary clinical services, the subsidiary focuses on establishing well-equipped diagnostic laboratories, outpatient consultation facilities, and dependable medical infrastructure in underserved districts.',
    vision:
      'To make reliable, modern diagnostic testing and patient-centered medical infrastructure accessible to families across semi-urban and rural Assam without forcing long-distance travel.',
    mission:
      'To build and operate clinically rigorous healthcare and diagnostic facilities supported by qualified medical professionals, standardized lab equipment, and transparent patient care.',
    goals: [
      {
        number: '01.',
        title: 'Regional Diagnostic Center Rollout',
        description:
          'Establish accredited pathology, imaging, and preventive health screening centers accessible to district and block-level communities.',
      },
      {
        number: '02.',
        title: 'Modern Medical Infrastructure Development',
        description:
          'Leverage Singo Group’s civil engineering capability to construct compliant, patient-friendly clinical campuses and outpatient facilities.',
      },
      {
        number: '03.',
        title: 'Clinical Governance & Quality Assurance',
        description:
          'Uphold strict laboratory calibration, infection-control protocols, and ethical healthcare administration across all service points.',
      },
      {
        number: '04.',
        title: 'Community Preventive Outreach',
        description:
          'Partner with local medical practitioners and rural health initiatives to expand early screening and maternal-child wellness access.',
      },
    ],
    highlights: [
      'Regional diagnostic laboratories and outpatient medical facilities',
      'Purpose-built healthcare infrastructure engineered for accessibility',
      'Preventive health screening & reliable pathology turnaround',
      'Incorporated in January 2026 to serve Assam communities',
    ],
    metrics: [
      { label: 'Incorporation', value: 'Jan 2026', context: 'Medical & diagnostic arm' },
      { label: 'Core Focus', value: 'Diagnostics & Care', context: 'Accessible clinical access' },
      { label: 'Facility Design', value: 'Turnkey Clinical', context: 'Built with Singo Engineering' },
      { label: 'Service Region', value: 'Assam Districts', context: 'Regional healthcare delivery' },
    ],
    registrations: ['Ministry of Corporate Affairs (Pvt. Ltd.)', 'GST & Clinical Compliance Framework'],
    synergyNote:
      'Partners with Singo Engineering India Pvt. Ltd. for specialized healthcare facility construction and shares group corporate governance led by the Board of Directors.',
    image: '/src/assets/images/singo_healthcare_clinic_1797522973563.jpg',
    imageAlt: 'Modern regional healthcare and diagnostic center architectural glass facade and landscaped entrance',
    leadDirector: 'Md Foyzal Hoque & Dilbor Hossain',
  },
];

export const DIRECTORS: Director[] = [
  {
    name: 'Dilbor Hossain',
    role: 'Director',
    qualification: 'B.Tech in Civil Engineering',
    activeSince: 'Active since 2014',
    bio: 'Holds a B.Tech in Civil Engineering and brings over a decade of hands-on experience in civil construction and infrastructure (active since 2014). Leads strategic expansion, engineering execution, and multi-entity operations across the Singo Group.',
    focusAreas: [
      'Strategic Group Expansion & Capital Projects',
      'Civil Engineering & EPC Execution Oversight',
      'Multi-Entity Operational Integration',
    ],
    portrait: '/src/assets/images/regenerated_image_1797601435533.png',
    portraitAlt: 'Studio portrait of Dilbor Hossain, Director at Singo Group',
  },
  {
    name: 'Md Foyzal Hoque',
    role: 'Director',
    qualification: 'Master of Arts (M.A.)',
    activeSince: 'Corporate Governance & Clean Energy',
    bio: 'Holds a Master of Arts (M.A.) qualification. Co-leads corporate governance, institutional coordination, regulatory compliance, and clean energy initiatives within the Group.',
    focusAreas: [
      'Corporate Governance & Regulatory Compliance',
      'GOBARdhan & Assam CBG Policy Institutional Coordination',
      'Clean Energy & Social Infrastructure Strategy',
    ],
    portrait: '/src/assets/images/regenerated_image_1797601437124.png',
    portraitAlt: 'Studio portrait of Md Foyzal Hoque, Director at Singo Group',
  },
];

export const DAIRY_POULTRY_CATALOG: CatalogProduct[] = [
  {
    id: 'sf-milk-bulk',
    subsidiarySlug: 'singo-food',
    entityName: 'Singo Food Industries Pvt. Ltd.',
    name: 'Chilled Raw & Pasteurized HF Whole Milk',
    category: 'Dairy Supply',
    packFormat: '20L / 40L Stainless Cans & 500ml Pouches',
    moq: '50 Litres / Day',
    supplyFrequency: 'Daily Cold-Chain Dispatch',
    description:
      'Farm-fresh Holstein Friesian milk chilled immediately after milking under MSME ZED-Pledge hygiene controls for regional retailers, sweet makers, and institutional kitchens.',
  },
  {
    id: 'sf-paneer-block',
    subsidiarySlug: 'singo-food',
    entityName: 'Singo Food Industries Pvt. Ltd.',
    name: 'Fresh Hygienic Dairy Paneer',
    category: 'Value-Added Dairy',
    packFormat: '1kg & 5kg Vacuum Food-Grade Blocks',
    moq: '20 kg / Order',
    supplyFrequency: 'Daily / Alternate Day',
    description:
      'Soft, high-protein paneer processed in stainless steel vats from single-source Singo herd milk for hotels, catering contractors, and grocery chains.',
  },
  {
    id: 'sf-curd-dahi',
    subsidiarySlug: 'singo-food',
    entityName: 'Singo Food Industries Pvt. Ltd.',
    name: 'Cultured Set Curd (Dahi) & Ghee',
    category: 'Value-Added Dairy',
    packFormat: '5kg Bulk Buckets & Retail Tubs',
    moq: '25 kg / Order',
    supplyFrequency: 'Scheduled Wholesale',
    description:
      'Consistent cultured curd and clarified butterfat produced with standardized pasteurization and cold storage across Assam.',
  },
  {
    id: 'sa-table-eggs',
    subsidiarySlug: 'singo-agro',
    entityName: 'Singo Agro Industries Pvt. Ltd.',
    name: 'Commercial Layer Table Eggs',
    category: 'Poultry Layer Supply',
    packFormat: '30-Egg Pulp Trays · 210-Egg Master Cartons',
    moq: '10 Cartons (2,100 Eggs)',
    supplyFrequency: 'Daily / Weekly Wholesale',
    description:
      'Fresh graded commercial layer eggs from biosecure, automated poultry housing with consistent shell strength and regional wholesale delivery.',
  },
  {
    id: 'sa-agro-feedstock',
    subsidiarySlug: 'singo-agro',
    entityName: 'Singo Agro Industries Pvt. Ltd.',
    name: 'Institutional Hotel & Distributor Supply Contract',
    category: 'Poultry & Dairy Combo',
    packFormat: 'Custom Scheduled Assortment',
    moq: 'Monthly Supply Agreement',
    supplyFrequency: 'Recurring Route Delivery',
    description:
      'Combined recurring supply of fresh milk, paneer, curd, and graded layer eggs tailored for hospitals, hostels, and regional retail distributors.',
  },
];

export const HEALTHCARE_SERVICES: HealthcareServiceItem[] = [
  {
    id: 'hc-pathology',
    department: 'Clinical Pathology',
    title: 'Blood Chemistry, CBC, Lipid & Diabetes Screening',
    turnaround: 'Same-Day Reporting',
    description:
      'Calibrated laboratory testing for routine blood panels, HbA1c, liver/kidney profiles, and thyroid screening accessible close to home.',
  },
  {
    id: 'hc-maternal',
    department: 'Preventive & Family Care',
    title: 'Antenatal, Maternal & Pediatric Wellness Panels',
    turnaround: 'Priority Same-Day',
    description:
      'Dedicated maternal hemoglobin, nutritional screening, and pediatric preventive diagnostics designed for semi-urban and rural Assam families.',
  },
  {
    id: 'hc-outpatient',
    department: 'Outpatient Consultation',
    title: 'General Medicine & Chronic Care Consultations',
    turnaround: 'Scheduled Daily Slots',
    description:
      'Outpatient physician appointments, hypertension and diabetes follow-up care, and structured clinical referrals.',
  },
  {
    id: 'hc-cardiac',
    department: 'Diagnostic Screening',
    title: 'ECG, Vital Monitoring & Pre-Employment Checkups',
    turnaround: 'Within 2 Hours',
    description:
      'Quick cardiac baseline ECG, blood pressure screening, and comprehensive health fitness packages for individuals and local institutions.',
  },
];

export const EPC_GALLERY: EpcGalleryProject[] = [
  {
    id: 'epc-1',
    title: 'Multi-Span River Bridge & Highway Approach Works',
    category: 'Public Civil Infrastructure',
    location: 'Assam Corridor',
    scope: 'Reinforced concrete piers, deck slab casting, guardrails, and monsoon-resilient embankments.',
    image: '/src/assets/images/epc_bridge_gallery_1797582246282.jpg',
    imageAlt: 'Completed multi-span concrete highway bridge crossing a river valley in Assam',
  },
  {
    id: 'epc-2',
    title: 'Turnkey Institutional Campus & Stormwater Drainage',
    category: 'Structural & Institutional Buildings',
    location: 'Guwahati & Regional Districts',
    scope: 'Seismic-compliant RCC frame structures, masonry, internal utility networks, and site drainage.',
    image: '/src/assets/images/epc_campus_gallery_1797582244230.jpg',
    imageAlt: 'Completed concrete and brick institutional campus building with landscaped courtyard in Northeast India',
  },
  {
    id: 'epc-3',
    title: 'Industrial & Greenfield CBG Civil Foundations',
    category: 'Industrial EPC & Site Supervision',
    location: 'Kokrajhar & Lower Assam',
    scope: 'Heavy anaerobic digester foundations, steel-concrete utility pads, and QA/QC engineering supervision.',
    image: '/src/assets/images/singo_engineering_epc_1797522973801.jpg',
    imageAlt: 'Civil engineers reviewing structural drawings on an active reinforced concrete site',
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2008',
    title: 'Foundation in Civil Infrastructure',
    description: 'Commenced civil construction and infrastructure operations in Assam.',
    entity: 'Group Origins',
  },
  {
    year: '2018',
    title: 'Singo Engineering India Pvt. Ltd.',
    description:
      'Incorporated Singo Engineering India Pvt. Ltd. to formalize large-scale civil engineering and EPC capabilities.',
    entity: 'Civil Engineering & EPC',
  },
  {
    year: '2022',
    title: 'Singo Food Industries Pvt. Ltd.',
    description:
      'Expanded into food and dairy production with the incorporation of Singo Food Industries Pvt. Ltd. and a 200-cow HF dairy farm.',
    entity: 'Dairy & Food Processing',
  },
  {
    year: '2025',
    title: 'Ministry of MSME ZED-Pledge',
    description:
      'Adopted the Ministry of MSME ZED-Pledge for sustainable and zero-defect manufacturing practices.',
    entity: 'Quality & Sustainability',
  },
  {
    year: 'Jan 2026',
    title: 'Singo Healthcare Pvt. Ltd.',
    description:
      'Incorporated Singo Healthcare Pvt. Ltd. to expand regional medical and diagnostic services.',
    entity: 'Healthcare Infrastructure',
  },
  {
    year: 'Jul 2026',
    title: 'Singo Agro Industries Pvt. Ltd.',
    description:
      'Incorporated Singo Agro Industries Pvt. Ltd. to scale modern commercial layer farming.',
    entity: 'Poultry & Agribusiness',
  },
  {
    year: '2026–Present',
    title: '3.0 TPD Greenfield CBG & FOM/LFOM Project',
    description:
      'Advancing the 3.0 TPD Greenfield CBG & FOM/LFOM Project at Naisapur, Srirampur (5-acre facility) under Singo Renewal Energy Pvt. Ltd., utilizing dairy farm feedstock and registered under Startup India, Udyam MSME, GST, and the national GOBARdhan portal.',
    entity: 'Singo Renewal Energy Pvt. Ltd.',
  },
];
