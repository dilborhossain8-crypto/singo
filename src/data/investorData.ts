export type DisclosureCategory = 'all' | 'financial' | 'esg' | 'governance';

export interface StakeholderDocument {
  id: string;
  referenceCode: string;
  title: string;
  category: Exclude<DisclosureCategory, 'all'>;
  categoryLabel: string;
  period: string;
  entity: string;
  summary: string;
  keyPoints: string[];
}

export interface EsgPillar {
  index: string;
  pillar: string;
  title: string;
  mandate: string;
  commitments: string[];
}

export const INVESTOR_METRICS = [
  {
    value: '5 Entities',
    label: 'Operating Subsidiaries',
    context: 'MCA-registered Pvt. Ltd. structure',
  },
  {
    value: '3.0 TPD',
    label: 'Greenfield CBG Capacity',
    context: '5-acre Naisapur, Srirampur campus',
  },
  {
    value: '200 Cows',
    label: 'HF Commercial Dairy Herd',
    context: 'Captive bio-energy feedstock anchor',
  },
  {
    value: '2025 ZED',
    label: 'MSME ZED-Pledge Adopted',
    context: 'Zero Defect Zero Effect manufacturing',
  },
];

export const STAKEHOLDER_DOCUMENTS: StakeholderDocument[] = [
  {
    id: 'doc-1',
    referenceCode: 'SG-AR-2026',
    title: 'Singo Group Multi-Entity Corporate Profile & Capital Overview',
    category: 'financial',
    categoryLabel: 'Financial & Statutory',
    period: 'FY 2025–26',
    entity: 'Singo Group (Consolidated)',
    summary:
      'Consolidated corporate structure overview spanning five registered Private Limited subsidiaries across civil EPC construction, dairy & food processing, commercial layer poultry, compressed bio-gas, and regional healthcare in Assam.',
    keyPoints: [
      'Operational lineage tracing back to 2008 civil infrastructure works in Assam and formal EPC incorporation in 2018.',
      'Dual-office administrative structure anchored in Khanapara (Guwahati) and Gossaigaon (Dist. Kokrajhar).',
      'Statutory GST and Udyam MSME registrations maintained across active operating entities.',
    ],
  },
  {
    id: 'doc-2',
    referenceCode: 'SRE-CBG-2026',
    title: '3.0 TPD Greenfield CBG & FOM/LFOM Project Information Memorandum',
    category: 'esg',
    categoryLabel: 'ESG & Clean Energy',
    period: '2026–Present',
    entity: 'Singo Renewal Energy Pvt. Ltd.',
    summary:
      'Technical and regulatory disclosure covering the 5-acre Compressed Bio-Gas and Fermented Organic Manure (FOM/LFOM) greenfield facility at Naisapur, Srirampur, Assam.',
    keyPoints: [
      'Developed under the national GOBARdhan Scheme 2026 and Assam CBG Policy 2026.',
      'Registered under Startup India, Udyam MSME, GST, and the national GOBARdhan portal.',
      'Secured captive organic manure feedstock pipeline from Singo Food Industries’ 200-cow Holstein Friesian dairy farm.',
    ],
  },
  {
    id: 'doc-3',
    referenceCode: 'SFI-ZED-2025',
    title: 'MSME ZED-Pledge Sustainability & Dairy Processing Disclosure',
    category: 'esg',
    categoryLabel: 'ESG & Clean Energy',
    period: '2025–2026',
    entity: 'Singo Food Industries Pvt. Ltd.',
    summary:
      'Environmental and operational quality disclosure detailing zero-defect dairy processing practices, herd nutrition management, and circular bio-waste routing.',
    keyPoints: [
      'Adopted the Ministry of MSME ZED-Pledge in 2025 for sustainable and zero-defect manufacturing.',
      'Operates a 200-cow Holstein Friesian (HF) commercial dairy farm with hygienic stainless-steel processing.',
      'Zero-waste agricultural loop returning FOM/LFOM organic manure for regional green fodder cultivation.',
    ],
  },
  {
    id: 'doc-4',
    referenceCode: 'SG-GOV-2026',
    title: 'Board Governance, Director Oversight & Expansion Charter',
    category: 'governance',
    categoryLabel: 'Corporate Governance',
    period: 'FY 2026–27',
    entity: 'Board of Directors',
    summary:
      'Governance charter detailing board leadership responsibilities, engineering QA/QC accountability, and multi-entity compliance oversight across all five group subsidiaries.',
    keyPoints: [
      'Dilbor Hossain (Director, B.Tech Civil Engineering, active since 2014) leads strategic expansion, EPC execution, and multi-entity operations.',
      'Md Foyzal Hoque (Director, M.A.) co-leads corporate governance, institutional coordination, regulatory compliance, and clean energy initiatives.',
      'Covers 2026 incorporations of Singo Healthcare Pvt. Ltd. (Jan 2026) and Singo Agro Industries Pvt. Ltd. (Jul 2026).',
    ],
  },
  {
    id: 'doc-5',
    referenceCode: 'SEI-EPC-2026',
    title: 'Civil Engineering EPC Execution & Risk Management Brief',
    category: 'financial',
    categoryLabel: 'Financial & Statutory',
    period: 'FY 2025–26',
    entity: 'Singo Engineering India Pvt. Ltd.',
    summary:
      'Operational disclosure detailing public and private civil infrastructure execution capability, in-house group capex delivery, and Northeast seismic/monsoon engineering controls.',
    keyPoints: [
      'Flagship EPC construction arm incorporated in 2018 following civil operations active since 2008.',
      'Delivers internal civil and structural works for Singo Group greenfield campuses, reducing third-party contractor slippage.',
      'Enforces standardized material testing, structural QA/QC, and site safety governance.',
    ],
  },
  {
    id: 'doc-6',
    referenceCode: 'SHC-SOC-2026',
    title: 'Social Infrastructure Impact: Regional Healthcare & Poultry Supply Chains',
    category: 'esg',
    categoryLabel: 'ESG & Clean Energy',
    period: '2026',
    entity: 'Singo Healthcare & Singo Agro',
    summary:
      'Social impact disclosure outlining 2026 strategic expansions into district-level diagnostic medical facilities and biosecure commercial layer poultry protein production.',
    keyPoints: [
      'Singo Healthcare Pvt. Ltd. (Jan 2026) expands accessible diagnostic laboratories and outpatient infrastructure across Assam districts.',
      'Singo Agro Industries Pvt. Ltd. (Jul 2026) builds local grain/maize procurement partnerships with Kokrajhar and regional farmers.',
      'Generates recurring skilled and semi-skilled rural employment across Lower and Central Assam.',
    ],
  },
];

export const ESG_PILLARS: EsgPillar[] = [
  {
    index: '01.',
    pillar: 'Environmental',
    title: 'Circular Bio-Energy & Zero-Defect Manufacturing',
    mandate:
      'Converting livestock and agricultural residues into clean vehicular bio-CNG and organic soil nutrients while enforcing MSME ZED standards.',
    commitments: [
      '3.0 TPD Greenfield CBG & FOM/LFOM facility at Naisapur, Srirampur (5-acre campus) under GOBARdhan Scheme 2026 & Assam CBG Policy 2026.',
      'Captive manure feedstock supply from Singo Food Industries’ 200-cow HF dairy farm and Singo Agro poultry operations.',
      'Ministry of MSME ZED-Pledge (adopted 2025) governing hygienic, resource-efficient food processing.',
    ],
  },
  {
    index: '02.',
    pillar: 'Social',
    title: 'Regional Healthcare Access & Rural Livelihoods',
    mandate:
      'Investing in essential social infrastructure, regional protein self-reliance, and stable rural employment across Assam.',
    commitments: [
      'Singo Healthcare Pvt. Ltd. (incorporated Jan 2026) bridging diagnostic and outpatient medical gaps in semi-urban and rural districts.',
      'Local maize, grain, and green fodder procurement networks supporting farmers across Kokrajhar and neighboring districts.',
      'Technical training and sustained employment for civil engineers, plant operators, veterinary staff, and healthcare personnel.',
    ],
  },
  {
    index: '03.',
    pillar: 'Governance',
    title: 'Multi-Entity Statutory Rigor & Board Oversight',
    mandate:
      'Maintaining transparent corporate accountability, regulatory registrations, and disciplined capital allocation across all five subsidiaries.',
    commitments: [
      'Board oversight led by Dilbor Hossain (B.Tech Civil Engineering, active since 2014) and Md Foyzal Hoque (M.A.).',
      'Active compliance across Ministry of Corporate Affairs (Pvt. Ltd. entities), GST, Udyam MSME, Startup India, and national GOBARdhan portal.',
      'In-house EPC supervision via Singo Engineering India Pvt. Ltd. ensuring transparent capex execution on group projects.',
    ],
  },
];
