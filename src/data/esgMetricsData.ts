export type EsgHorizon = 'baseline' | 'commissioning' | 'steady';
export type EsgPillarFilter = 'all' | 'Environmental' | 'Social' | 'Governance';

export interface QuarterlyOffsetPoint {
  quarter: string;
  methaneCaptureTco2e: number;
  fuelDisplacementTco2e: number;
  fertilizerOffsetTco2e: number;
  cbgProducedTonnes: number;
}

export interface EsgLedgerRow {
  id: string;
  metric: string;
  pillar: 'Environmental' | 'Social' | 'Governance';
  entity: string;
  unit: string;
  baselineVal: string;
  targetVal: string;
  status: 'Active' | 'Commissioning' | 'ZED Aligned' | 'Registered';
}

export const HORIZON_CONFIG: Record<
  EsgHorizon,
  {
    label: string;
    period: string;
    defaultUtilizationPct: number;
    defaultFeedstockTpd: number;
    summaryNote: string;
    quarterly: QuarterlyOffsetPoint[];
  }
> = {
  baseline: {
    label: 'FY 2025–26 Baseline',
    period: 'Apr 2025 – Mar 2026',
    defaultUtilizationPct: 35,
    defaultFeedstockTpd: 28,
    summaryNote:
      'Reflects active 200-cow HF dairy manure composting, ZED-Pledge cold-chain dairy efficiency, and pre-commissioning site readiness at Naisapur.',
    quarterly: [
      {
        quarter: 'Q1 FY26',
        methaneCaptureTco2e: 185,
        fuelDisplacementTco2e: 0,
        fertilizerOffsetTco2e: 65,
        cbgProducedTonnes: 0,
      },
      {
        quarter: 'Q2 FY26',
        methaneCaptureTco2e: 210,
        fuelDisplacementTco2e: 0,
        fertilizerOffsetTco2e: 78,
        cbgProducedTonnes: 0,
      },
      {
        quarter: 'Q3 FY26',
        methaneCaptureTco2e: 245,
        fuelDisplacementTco2e: 40,
        fertilizerOffsetTco2e: 92,
        cbgProducedTonnes: 14,
      },
      {
        quarter: 'Q4 FY26',
        methaneCaptureTco2e: 290,
        fuelDisplacementTco2e: 110,
        fertilizerOffsetTco2e: 115,
        cbgProducedTonnes: 38,
      },
    ],
  },
  commissioning: {
    label: 'FY 2026–27 Ramp-Up',
    period: 'Apr 2026 – Mar 2027',
    defaultUtilizationPct: 75,
    defaultFeedstockTpd: 56,
    summaryNote:
      'Models phased ramp-up of the 3.0 TPD Greenfield CBG & FOM/LFOM plant at Naisapur alongside Singo Agro poultry litter feedstock integration.',
    quarterly: [
      {
        quarter: 'Q1 FY27',
        methaneCaptureTco2e: 520,
        fuelDisplacementTco2e: 310,
        fertilizerOffsetTco2e: 165,
        cbgProducedTonnes: 112,
      },
      {
        quarter: 'Q2 FY27',
        methaneCaptureTco2e: 640,
        fuelDisplacementTco2e: 420,
        fertilizerOffsetTco2e: 205,
        cbgProducedTonnes: 154,
      },
      {
        quarter: 'Q3 FY27',
        methaneCaptureTco2e: 760,
        fuelDisplacementTco2e: 530,
        fertilizerOffsetTco2e: 245,
        cbgProducedTonnes: 196,
      },
      {
        quarter: 'Q4 FY27',
        methaneCaptureTco2e: 850,
        fuelDisplacementTco2e: 625,
        fertilizerOffsetTco2e: 280,
        cbgProducedTonnes: 228,
      },
    ],
  },
  steady: {
    label: 'Full 3.0 TPD Steady-State',
    period: 'Design Capacity (Annualized)',
    defaultUtilizationPct: 95,
    defaultFeedstockTpd: 75,
    summaryNote:
      'Annualized nameplate performance of the 5-acre Naisapur CBG plant operating at 95% availability under GOBARdhan Scheme 2026 & Assam CBG Policy 2026.',
    quarterly: [
      {
        quarter: 'Q1 Design',
        methaneCaptureTco2e: 980,
        fuelDisplacementTco2e: 745,
        fertilizerOffsetTco2e: 320,
        cbgProducedTonnes: 260,
      },
      {
        quarter: 'Q2 Design',
        methaneCaptureTco2e: 995,
        fuelDisplacementTco2e: 760,
        fertilizerOffsetTco2e: 325,
        cbgProducedTonnes: 264,
      },
      {
        quarter: 'Q3 Design',
        methaneCaptureTco2e: 1010,
        fuelDisplacementTco2e: 775,
        fertilizerOffsetTco2e: 330,
        cbgProducedTonnes: 268,
      },
      {
        quarter: 'Q4 Design',
        methaneCaptureTco2e: 1020,
        fuelDisplacementTco2e: 785,
        fertilizerOffsetTco2e: 335,
        cbgProducedTonnes: 272,
      },
    ],
  },
};

export const ESG_LEDGER_ROWS: EsgLedgerRow[] = [
  {
    id: 'esg-1',
    metric: 'Greenfield CBG Output Capacity',
    pillar: 'Environmental',
    entity: 'Singo Renewal Energy Pvt. Ltd.',
    unit: 'TPD',
    baselineVal: '0.45',
    targetVal: '3.00',
    status: 'Commissioning',
  },
  {
    id: 'esg-2',
    metric: 'Captive Dairy Herd Bio-Feedstock',
    pillar: 'Environmental',
    entity: 'Singo Food Industries Pvt. Ltd.',
    unit: 'HF Cows',
    baselineVal: '200',
    targetVal: '200+',
    status: 'Active',
  },
  {
    id: 'esg-3',
    metric: 'Fermented Organic Manure (FOM/LFOM) Campus',
    pillar: 'Environmental',
    entity: 'Singo Renewal Energy Pvt. Ltd.',
    unit: 'Acres',
    baselineVal: '5.0',
    targetVal: '5.0',
    status: 'Commissioning',
  },
  {
    id: 'esg-4',
    metric: 'Ministry of MSME ZED-Pledge Compliance',
    pillar: 'Environmental',
    entity: 'Singo Food Industries Pvt. Ltd.',
    unit: 'Standard',
    baselineVal: 'Adopted 2025',
    targetVal: 'Zero-Defect',
    status: 'ZED Aligned',
  },
  {
    id: 'esg-5',
    metric: 'Regional Diagnostic & Medical Infrastructure',
    pillar: 'Social',
    entity: 'Singo Healthcare Pvt. Ltd.',
    unit: 'Entity Status',
    baselineVal: 'Inc. Jan 2026',
    targetVal: 'District Rollout',
    status: 'Active',
  },
  {
    id: 'esg-6',
    metric: 'Commercial Layer Poultry & Rural Grain Sourcing',
    pillar: 'Social',
    entity: 'Singo Agro Industries Pvt. Ltd.',
    unit: 'Entity Status',
    baselineVal: 'Inc. Jul 2026',
    targetVal: 'Kokrajhar Grid',
    status: 'Active',
  },
  {
    id: 'esg-7',
    metric: 'Turnkey Civil EPC Safety & QA/QC Oversight',
    pillar: 'Governance',
    entity: 'Singo Engineering India Pvt. Ltd.',
    unit: 'Years Active',
    baselineVal: 'Since 2018',
    targetVal: 'Zero Incident',
    status: 'Active',
  },
  {
    id: 'esg-8',
    metric: 'GOBARdhan, Startup India & Udyam Registrations',
    pillar: 'Governance',
    entity: 'Singo Group / Renewal Energy',
    unit: 'Portals',
    baselineVal: '4 Verified',
    targetVal: '100% Filed',
    status: 'Registered',
  },
];
