import { useMemo, useState } from 'react';
import { Download, RotateCcw, Search } from 'lucide-react';
import {
  ESG_LEDGER_ROWS,
  EsgHorizon,
  EsgLedgerRow,
  EsgPillarFilter,
  HORIZON_CONFIG,
} from '../data/esgMetricsData';

const HORIZONS: EsgHorizon[] = ['baseline', 'commissioning', 'steady'];
const PILLAR_FILTERS: EsgPillarFilter[] = ['all', 'Environmental', 'Social', 'Governance'];

function exportLedgerCsv(rows: EsgLedgerRow[]) {
  const headers = ['Metric', 'Pillar', 'Subsidiary Entity', 'Unit', 'Current Baseline', 'Target / Design', 'Status'];
  const csvRows = [
    headers.join(','),
    ...rows.map((r) =>
      [r.metric, r.pillar, r.entity, r.unit, r.baselineVal, r.targetVal, r.status]
        .map((cell) => `"${cell.replace(/"/g, '""')}"`)
        .join(',')
    ),
  ];
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'singo_group_esg_performance_ledger.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function StatusLabel({ status }: { status: EsgLedgerRow['status'] }) {
  const styles: Record<EsgLedgerRow['status'], string> = {
    Active: 'text-emerald-800 bg-emerald-50 border-emerald-200',
    'ZED Aligned': 'text-emerald-800 bg-emerald-50 border-emerald-200',
    Registered: 'text-slate-800 bg-slate-100 border-slate-200',
    Commissioning: 'text-amber-800 bg-amber-50 border-amber-200',
  };

  return (
    <span
      className={`inline-block px-2 py-0.5 text-xs font-medium rounded border whitespace-nowrap ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export function EsgCarbonDashboard() {
  const [horizon, setHorizon] = useState<EsgHorizon>('commissioning');
  const [utilizationPct, setUtilizationPct] = useState<number>(
    HORIZON_CONFIG.commissioning.defaultUtilizationPct
  );
  const [feedstockTpd, setFeedstockTpd] = useState<number>(
    HORIZON_CONFIG.commissioning.defaultFeedstockTpd
  );
  const [selectedQuarterIdx, setSelectedQuarterIdx] = useState<number>(3);

  const [pillarFilter, setPillarFilter] = useState<EsgPillarFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const currentConfig = HORIZON_CONFIG[horizon];

  const handleHorizonChange = (next: EsgHorizon) => {
    setHorizon(next);
    setUtilizationPct(HORIZON_CONFIG[next].defaultUtilizationPct);
    setFeedstockTpd(HORIZON_CONFIG[next].defaultFeedstockTpd);
    setSelectedQuarterIdx(3);
  };

  const handleReset = () => {
    setUtilizationPct(currentConfig.defaultUtilizationPct);
    setFeedstockTpd(currentConfig.defaultFeedstockTpd);
  };

  // Scale quarterly trajectory dynamically when user adjusts utilization/feedstock simulator
  const scaleFactor = useMemo(() => {
    const baseUtil = currentConfig.defaultUtilizationPct || 1;
    const baseFeed = currentConfig.defaultFeedstockTpd || 1;
    return (utilizationPct / baseUtil) * 0.65 + (feedstockTpd / baseFeed) * 0.35;
  }, [currentConfig, utilizationPct, feedstockTpd]);

  const scaledQuarterly = useMemo(() => {
    return currentConfig.quarterly.map((q) => {
      const methane = Math.round(q.methaneCaptureTco2e * scaleFactor);
      const fuel = Math.round(q.fuelDisplacementTco2e * scaleFactor);
      const fertilizer = Math.round(q.fertilizerOffsetTco2e * scaleFactor);
      const cbg = Math.round(q.cbgProducedTonnes * scaleFactor);
      return {
        ...q,
        methaneCaptureTco2e: methane,
        fuelDisplacementTco2e: fuel,
        fertilizerOffsetTco2e: fertilizer,
        cbgProducedTonnes: cbg,
        totalTco2e: methane + fuel + fertilizer,
      };
    });
  }, [currentConfig, scaleFactor]);

  const totals = useMemo(() => {
    return scaledQuarterly.reduce(
      (acc, q) => ({
        methane: acc.methane + q.methaneCaptureTco2e,
        fuel: acc.fuel + q.fuelDisplacementTco2e,
        fertilizer: acc.fertilizer + q.fertilizerOffsetTco2e,
        cbg: acc.cbg + q.cbgProducedTonnes,
        total: acc.total + q.totalTco2e,
      }),
      { methane: 0, fuel: 0, fertilizer: 0, cbg: 0, total: 0 }
    );
  }, [scaledQuarterly]);

  const annualFomTonnes = Math.round(feedstockTpd * 330 * 0.28 * (utilizationPct / 100));
  const maxQuarterTotal = Math.max(...scaledQuarterly.map((q) => q.totalTco2e), 100);
  const activeQuarter = scaledQuarterly[selectedQuarterIdx] ?? scaledQuarterly[0];

  const filteredLedger = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return ESG_LEDGER_ROWS.filter((row) => {
      const matchesPillar = pillarFilter === 'all' || row.pillar === pillarFilter;
      const matchesQuery =
        !query ||
        row.metric.toLowerCase().includes(query) ||
        row.entity.toLowerCase().includes(query);
      return matchesPillar && matchesQuery;
    });
  }, [pillarFilter, searchQuery]);

  const methaneShare = totals.total > 0 ? Math.round((totals.methane / totals.total) * 100) : 0;
  const fuelShare = totals.total > 0 ? Math.round((totals.fuel / totals.total) * 100) : 0;
  const fertShare = Math.max(0, 100 - methaneShare - fuelShare);

  return (
    <section
      id="esg-carbon-dashboard"
      className="py-16 bg-slate-50 border-b border-slate-200 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header & Horizon Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-emerald-800">
              Interactive Carbon &amp; Impact Analytics
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              ESG Performance &amp; Carbon Offset Tracker
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {currentConfig.summaryNote}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Select ESG reporting horizon"
            className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/80 rounded-lg self-start lg:self-auto"
          >
            {HORIZONS.map((h) => {
              const active = horizon === h;
              return (
                <button
                  key={h}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => handleHorizonChange(h)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {HORIZON_CONFIG[h].label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 4-Column Carbon & Bio-Output KPI Strip */}
        <div className="bg-white rounded-xl border border-slate-200 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
          <div className="p-6 space-y-1">
            <p className="text-xs text-slate-500">Annual Carbon Abatement</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-emerald-800 tabular-nums">
              {totals.total.toLocaleString()} tCO₂e
            </p>
            <p className="text-xs text-slate-600">{currentConfig.period}</p>
          </div>

          <div className="p-6 space-y-1">
            <p className="text-xs text-slate-500">Clean CBG Yield</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {totals.cbg.toLocaleString()} T
            </p>
            <p className="text-xs text-slate-600">Vehicular-grade bio-CNG</p>
          </div>

          <div className="p-6 space-y-1">
            <p className="text-xs text-slate-500">Organic FOM / LFOM</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {annualFomTonnes.toLocaleString()} T
            </p>
            <p className="text-xs text-slate-600">Synthetic fertilizer offset</p>
          </div>

          <div className="p-6 space-y-1">
            <p className="text-xs text-slate-500">Methane Capture Share</p>
            <p className="font-mono text-2xl sm:text-3xl font-semibold text-slate-900 tabular-nums">
              {methaneShare}%
            </p>
            <p className="text-xs text-slate-600">Dairy &amp; poultry waste loop</p>
          </div>
        </div>

        {/* Interactive Chart + Operational Lever Simulator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Quarterly Carbon Abatement Chart */}
          <div className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  Quarterly Carbon Abatement Trajectory (tCO₂e)
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Click any quarter bar to inspect breakdown across abatement pathways
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-800 inline-block" />
                  <span>Methane Capture</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-emerald-500 inline-block" />
                  <span>Fuel Offset</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-slate-400 inline-block" />
                  <span>FOM Manure</span>
                </span>
              </div>
            </div>

            {/* Interactive Stacked Bar Chart */}
            <div className="grid grid-cols-4 gap-4 sm:gap-6 items-end h-56 pt-4 border-b border-slate-200 pb-2">
              {scaledQuarterly.map((q, idx) => {
                const isSelected = idx === selectedQuarterIdx;
                const totalHeightPct = Math.max(8, Math.round((q.totalTco2e / maxQuarterTotal) * 100));
                const methPct = q.totalTco2e > 0 ? (q.methaneCaptureTco2e / q.totalTco2e) * 100 : 0;
                const fuelPct = q.totalTco2e > 0 ? (q.fuelDisplacementTco2e / q.totalTco2e) * 100 : 0;
                const fertPct = Math.max(0, 100 - methPct - fuelPct);

                return (
                  <button
                    key={q.quarter}
                    type="button"
                    onClick={() => setSelectedQuarterIdx(idx)}
                    aria-pressed={isSelected}
                    className={`group flex flex-col items-center justify-end h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-700 rounded-md px-1 ${
                      isSelected ? 'opacity-100' : 'opacity-80 hover:opacity-100'
                    }`}
                  >
                    <span className="font-mono text-xs font-semibold text-slate-800 tabular-nums mb-2">
                      {q.totalTco2e}
                    </span>
                    <div
                      style={{ height: `${totalHeightPct}%` }}
                      className={`w-full max-w-[68px] flex flex-col-reverse rounded-t-md overflow-hidden transition-transform duration-150 ${
                        isSelected ? 'ring-2 ring-slate-900 ring-offset-2' : ''
                      }`}
                    >
                      <div style={{ height: `${methPct}%` }} className="bg-emerald-800 w-full" />
                      <div style={{ height: `${fuelPct}%` }} className="bg-emerald-500 w-full" />
                      <div style={{ height: `${fertPct}%` }} className="bg-slate-400 w-full" />
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-4 gap-4 sm:gap-6 text-center -mt-3">
              {scaledQuarterly.map((q, idx) => (
                <button
                  key={q.quarter}
                  type="button"
                  onClick={() => setSelectedQuarterIdx(idx)}
                  className={`font-mono text-xs cursor-pointer ${
                    idx === selectedQuarterIdx
                      ? 'font-semibold text-slate-900'
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  {q.quarter}
                </button>
              ))}
            </div>

            {/* Selected Quarter Breakdown Bar */}
            <div className="bg-slate-50 rounded-lg border border-slate-200 p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div>
                <p className="text-slate-500">Selected Period</p>
                <p className="font-mono font-semibold text-slate-900 mt-0.5">
                  {activeQuarter.quarter}
                </p>
              </div>
              <div>
                <p className="text-slate-500">Methane Avoided</p>
                <p className="font-mono font-semibold text-emerald-800 tabular-nums mt-0.5">
                  {activeQuarter.methaneCaptureTco2e} tCO₂e
                </p>
              </div>
              <div>
                <p className="text-slate-500">Fossil Fuel Offset</p>
                <p className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {activeQuarter.fuelDisplacementTco2e} tCO₂e
                </p>
              </div>
              <div>
                <p className="text-slate-500">FOM Manure Offset</p>
                <p className="font-mono font-semibold text-slate-900 tabular-nums mt-0.5">
                  {activeQuarter.fertilizerOffsetTco2e} tCO₂e
                </p>
              </div>
            </div>
          </div>

          {/* Right: Plant Utilization & Feedstock Offset Simulator */}
          <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-lg font-bold text-slate-900">
                    CBG &amp; Feedstock Sensitivity Simulator
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Model plant utilization and organic biomass throughput for Naisapur (5 Acres)
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-slate-900 px-2.5 py-1.5 rounded-md border border-slate-200 hover:bg-slate-50 cursor-pointer shrink-0"
                >
                  <RotateCcw className="w-3 h-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="sim-util" className="font-medium text-slate-700">
                      CBG Plant Utilization Rate
                    </label>
                    <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                      {utilizationPct}%
                    </span>
                  </div>
                  <input
                    id="sim-util"
                    type="range"
                    min={20}
                    max={100}
                    step={5}
                    value={utilizationPct}
                    onChange={(e) => setUtilizationPct(Number(e.target.value))}
                    className="w-full accent-emerald-800 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                    <span>20%</span>
                    <span>60%</span>
                    <span>100%</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <label htmlFor="sim-feed" className="font-medium text-slate-700">
                      Daily Dairy &amp; Agro Biomass Input
                    </label>
                    <span className="font-mono font-semibold text-emerald-800 tabular-nums">
                      {feedstockTpd} TPD
                    </span>
                  </div>
                  <input
                    id="sim-feed"
                    type="range"
                    min={15}
                    max={85}
                    step={5}
                    value={feedstockTpd}
                    onChange={(e) => setFeedstockTpd(Number(e.target.value))}
                    className="w-full accent-emerald-800 cursor-pointer"
                  />
                  <div className="flex justify-between text-[11px] font-mono text-slate-400 mt-1">
                    <span>15 TPD</span>
                    <span>50 TPD</span>
                    <span>85 TPD</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Source Share Breakdown */}
            <div className="space-y-3 pt-5 border-t border-slate-200">
              <p className="text-xs font-medium text-slate-700">
                Abatement Pathway Mix ({totals.total.toLocaleString()} tCO₂e/yr)
              </p>
              <div className="h-3 w-full rounded-full overflow-hidden flex bg-slate-100">
                <div style={{ width: `${methaneShare}%` }} className="bg-emerald-800 h-full" />
                <div style={{ width: `${fuelShare}%` }} className="bg-emerald-500 h-full" />
                <div style={{ width: `${fertShare}%` }} className="bg-slate-400 h-full" />
              </div>
              <div className="grid grid-cols-3 gap-3 text-xs pt-1">
                <div>
                  <p className="text-slate-500">Methane Capture</p>
                  <p className="font-mono font-semibold text-slate-900 tabular-nums">
                    {methaneShare}% ({totals.methane.toLocaleString()} T)
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">Bio-CNG Offset</p>
                  <p className="font-mono font-semibold text-slate-900 tabular-nums">
                    {fuelShare}% ({totals.fuel.toLocaleString()} T)
                  </p>
                </div>
                <div>
                  <p className="text-slate-500">FOM Fertilizer</p>
                  <p className="font-mono font-semibold text-slate-900 tabular-nums">
                    {fertShare}% ({totals.fertilizer.toLocaleString()} T)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* High-Density ESG Operational Ledger Table */}
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="p-5 sm:px-6 border-b border-slate-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              {PILLAR_FILTERS.map((pillar) => {
                const active = pillarFilter === pillar;
                return (
                  <button
                    key={pillar}
                    type="button"
                    onClick={() => setPillarFilter(pillar)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900'
                    }`}
                  >
                    {pillar === 'all' ? 'All Pillars' : pillar}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative">
                <Search
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter metric or entity..."
                  aria-label="Filter ESG operational metrics"
                  className="pl-8 pr-3 py-1.5 text-xs rounded-lg border border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-700 w-52"
                />
              </div>

              <button
                type="button"
                onClick={() => exportLedgerCsv(filteredLedger)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold text-white bg-emerald-800 hover:bg-emerald-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {filteredLedger.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <p className="text-sm font-medium text-slate-800">
                No ESG indicators match your current filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setPillarFilter('all');
                  setSearchQuery('');
                }}
                className="text-xs font-semibold text-emerald-800 hover:underline cursor-pointer"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[720px]">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-600">
                    <th className="py-3 px-6">ESG Performance Indicator</th>
                    <th className="py-3 px-4">Pillar</th>
                    <th className="py-3 px-4">Subsidiary Entity</th>
                    <th className="py-3 px-4 text-right">Baseline</th>
                    <th className="py-3 px-4 text-right">Target / Scope</th>
                    <th className="py-3 px-6 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-sm">
                  {filteredLedger.map((row) => (
                    <tr key={row.id} className="hover:bg-slate-50/70 transition-colors">
                      <td className="py-3 px-6 font-medium text-slate-900">{row.metric}</td>
                      <td className="py-3 px-4 text-xs text-slate-600">{row.pillar}</td>
                      <td className="py-3 px-4 text-xs text-slate-700">{row.entity}</td>
                      <td className="py-3 px-4 font-mono text-xs text-slate-700 text-right tabular-nums">
                        {row.baselineVal} <span className="text-slate-400">{row.unit}</span>
                      </td>
                      <td className="py-3 px-4 font-mono text-xs font-semibold text-slate-900 text-right tabular-nums">
                        {row.targetVal}
                      </td>
                      <td className="py-3 px-6 text-right">
                        <StatusLabel status={row.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
