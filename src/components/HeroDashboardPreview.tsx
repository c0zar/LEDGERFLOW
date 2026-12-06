import { useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  Search,
} from 'lucide-react';
import {
  formatMoney,
  getMetricDataset,
  LEDGER_TRANSACTIONS,
  type EntityKey,
  type LedgerTransaction,
  type MetricKey,
  type TimeframeKey,
} from '../data/dashboardData';
import type { TranslationContent } from '../data/translations';

interface HeroDashboardPreviewProps {
  t: TranslationContent;
  onOpenModal: (mode: 'trial' | 'demo') => void;
}

const METRIC_KEYS: MetricKey[] = ['cashflow', 'arr', 'burn', 'margin'];
const TIMEFRAME_KEYS: TimeframeKey[] = ['30d', '90d', '12m', 'ytd'];
const ENTITY_KEYS: EntityKey[] = ['all', 'us', 'eu'];

export function HeroDashboardPreview({ t, onOpenModal }: HeroDashboardPreviewProps) {
  const [selectedMetric, setSelectedMetric] = useState<MetricKey>('cashflow');
  const [selectedTimeframe, setSelectedTimeframe] = useState<TimeframeKey>('90d');
  const [selectedEntity, setSelectedEntity] = useState<EntityKey>('all');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'reconciled' | 'review'>('all');
  const [reconciledOverrides, setReconciledOverrides] = useState<Record<string, boolean>>({});
  const [exportedFeedback, setExportedFeedback] = useState(false);

  const activeDataset = useMemo(
    () => getMetricDataset(selectedMetric, selectedTimeframe, selectedEntity),
    [selectedMetric, selectedTimeframe, selectedEntity]
  );

  // Compute all 4 KPI summaries for the top metric selector strip
  const metricPreviews = useMemo(() => {
    return METRIC_KEYS.map((key) => ({
      key,
      data: getMetricDataset(key, selectedTimeframe, selectedEntity),
      meta: t.dashboard.metrics[key],
    }));
  }, [selectedTimeframe, selectedEntity, t]);

  // Transactions with entity, search, status filter, and interactive reconciliation overrides
  const visibleTransactions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return LEDGER_TRANSACTIONS.map((tx): LedgerTransaction => {
      if (reconciledOverrides[tx.id]) {
        return { ...tx, status: 'reconciled' };
      }
      return tx;
    }).filter((tx) => {
      if (selectedEntity !== 'all' && tx.entityKey !== selectedEntity) {
        return false;
      }
      if (statusFilter !== 'all' && tx.status !== statusFilter) {
        return false;
      }
      if (query) {
        const hay = `${tx.counterparty} ${tx.category} ${tx.entity}`.toLowerCase();
        return hay.includes(query);
      }
      return true;
    });
  }, [selectedEntity, statusFilter, searchQuery, reconciledOverrides]);

  // SVG Chart geometry
  const chartWidth = 760;
  const chartHeight = 220;
  const padLeft = 56;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 28;
  const innerWidth = chartWidth - padLeft - padRight;
  const innerHeight = chartHeight - padTop - padBottom;

  const { minVal, maxVal, primaryCoords, baselineCoords, yTicks } = useMemo(() => {
    const allNums = activeDataset.points.flatMap((p) => [p.primary, p.baseline]);
    const rawMin = Math.min(...allNums);
    const rawMax = Math.max(...allNums);
    const span = Math.max(rawMax - rawMin, 1);
    const min = activeDataset.formatType === 'percent' ? Math.floor(rawMin - 2) : Math.max(0, rawMin - span * 0.18);
    const max = activeDataset.formatType === 'percent' ? Math.ceil(rawMax + 2) : rawMax + span * 0.12;
    const range = Math.max(max - min, 1);

    const pts = activeDataset.points;
    const xStep = pts.length > 1 ? innerWidth / (pts.length - 1) : innerWidth;

    const toCoord = (val: number, idx: number) => ({
      x: padLeft + idx * xStep,
      y: padTop + innerHeight - ((val - min) / range) * innerHeight,
    });

    const pCoords = pts.map((p, i) => toCoord(p.primary, i));
    const bCoords = pts.map((p, i) => toCoord(p.baseline, i));
    const ticks = [0, 0.5, 1].map((ratio) => min + ratio * range);

    return {
      minVal: min,
      maxVal: max,
      primaryCoords: pCoords,
      baselineCoords: bCoords,
      yTicks: ticks,
    };
  }, [activeDataset, innerWidth, innerHeight]);

  const primaryLinePath = primaryCoords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const baselineLinePath = baselineCoords
    .map((c, idx) => `${idx === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ');

  const areaPath =
    primaryCoords.length > 0
      ? `${primaryLinePath} L ${primaryCoords[primaryCoords.length - 1].x.toFixed(1)} ${(
          padTop + innerHeight
        ).toFixed(1)} L ${primaryCoords[0].x.toFixed(1)} ${(padTop + innerHeight).toFixed(1)} Z`
      : '';

  const formatAxisValue = (val: number): string => {
    if (activeDataset.formatType === 'percent') {
      return `${val.toFixed(0)}%`;
    }
    const symbol = selectedEntity === 'eu' ? '€' : '$';
    if (val >= 1_000_000) return `${symbol}${(val / 1_000_000).toFixed(1)}M`;
    if (val >= 1_000) return `${symbol}${Math.round(val / 1_000)}k`;
    return `${symbol}${Math.round(val)}`;
  };

  const formatPointValue = (val: number): string => {
    if (activeDataset.formatType === 'percent') {
      return `${val.toFixed(1)}%`;
    }
    return formatMoney(val, selectedEntity);
  };

  const handleExportCsv = () => {
    const header = ['ID', 'Date', 'Counterparty', 'Entity', 'Category', 'Status', 'Amount'];
    const rows = visibleTransactions.map((tx) => {
      const amount = selectedEntity === 'eu' ? tx.amountEur : tx.amountUsd;
      const currency = selectedEntity === 'eu' ? 'EUR' : 'USD';
      return [tx.id, tx.date, `"${tx.counterparty}"`, tx.entity, `"${tx.category}"`, tx.status, `${amount} ${currency}`].join(',');
    });
    const csvContent = [header.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `ledgerflow-${selectedEntity}-${selectedTimeframe}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setExportedFeedback(true);
    window.setTimeout(() => setExportedFeedback(false), 2000);
  };

  const activePointIndex = hoveredIndex ?? primaryCoords.length - 1;
  const activePoint = activeDataset.points[activePointIndex];
  const activeCoord = primaryCoords[activePointIndex];
  const metricMeta = t.dashboard.metrics[selectedMetric];

  // Keep unused vars satisfied
  void minVal;
  void maxVal;

  return (
    <section id="top" className="pt-12 pb-16 sm:pt-16 sm:pb-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Hero Header Copy */}
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium tracking-wide text-[#047857] mb-3">
            {t.hero.kicker}
          </p>
          <h1
            style={{ textWrap: 'balance' }}
            className="font-display text-[clamp(2.25rem,4.2vw,3.5rem)] font-bold tracking-[-0.03em] leading-[1.08] text-[#0F172A]"
          >
            {t.hero.headline}
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#475569] max-w-2xl mx-auto">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('trial')}
              className="px-5 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowUpRight className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            </button>
            <a
              href="#roi-calculator"
              className="px-5 py-2.5 text-sm font-medium text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
            >
              {t.hero.secondaryCta}
            </a>
          </div>

          {/* Unboxed trust markers */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs text-[#64748B]">
            {t.hero.trustMarkers.map((marker, idx) => (
              <span key={marker} className="inline-flex items-center gap-3">
                {idx > 0 && <span aria-hidden="true">·</span>}
                <span>{marker}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Live Dashboard Mockup */}
        <div
          id="preview"
          className="mt-12 sm:mt-14 bg-white border border-[#E2E8F0] rounded-xl shadow-[0_20px_50px_-16px_rgba(15,23,42,0.08)] overflow-hidden"
        >
          {/* Workspace Header Bar */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 min-w-0">
              <span className="text-xs font-semibold tracking-tight text-[#0F172A] whitespace-nowrap">
                {t.dashboard.breadcrumbs}
              </span>
              <span className="hidden sm:inline text-[#CBD5E1]" aria-hidden="true">
                /
              </span>
              <span className="text-xs text-[#64748B] truncate">{t.dashboard.syncLabel}</span>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Entity Filter */}
              <div
                role="group"
                aria-label="Entity scope"
                className="flex items-center p-0.5 bg-white border border-[#E2E8F0] rounded-lg"
              >
                {ENTITY_KEYS.map((entity) => {
                  const active = selectedEntity === entity;
                  return (
                    <button
                      key={entity}
                      type="button"
                      onClick={() => setSelectedEntity(entity)}
                      aria-pressed={active}
                      className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                        active
                          ? 'bg-[#0F172A] text-white'
                          : 'text-[#475569] hover:text-[#0F172A]'
                      }`}
                    >
                      {t.dashboard.entities[entity]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981]"
              >
                {exportedFeedback ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#047857]" aria-hidden="true" />
                    <span className="text-[#047857]">{t.dashboard.exportedNotice}</span>
                  </>
                ) : (
                  <>
                    <Download className="w-3.5 h-3.5 text-[#64748B]" aria-hidden="true" />
                    <span>{t.dashboard.exportCsv}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* 4 Interactive Metric Selector Tabs */}
          <div
            role="tablist"
            aria-label="Financial metrics"
            className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#E2E8F0] divide-y lg:divide-y-0 divide-x divide-[#E2E8F0] bg-white"
          >
            {metricPreviews.map(({ key, data, meta }) => {
              const active = selectedMetric === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedMetric(key)}
                  className={`text-left px-4 sm:px-5 py-4 transition-colors cursor-pointer relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#10B981] ${
                    active ? 'bg-[#F8FAFC]' : 'bg-white hover:bg-[#F8FAFC]/60'
                  }`}
                >
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-[#10B981]"
                    />
                  )}
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#475569] truncate">
                      {meta.shortLabel}
                    </span>
                    <span className="font-mono-nums text-xs font-medium text-[#047857] whitespace-nowrap shrink-0">
                      {data.deltaDisplay}
                    </span>
                  </div>
                  <div className="mt-1.5 font-mono-nums text-xl sm:text-2xl font-semibold tracking-tight text-[#0F172A]">
                    {data.primaryDisplay}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Chart Viewport + Supporting Breakdown */}
          <div className="p-4 sm:p-6 border-b border-[#E2E8F0]">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5">
              <div>
                <div className="flex flex-wrap items-baseline gap-3">
                  <h2 className="font-display text-base sm:text-lg font-semibold text-[#0F172A]">
                    {metricMeta.label}
                  </h2>
                  <span className="font-mono-nums text-sm font-medium text-[#047857]">
                    {activeDataset.deltaDisplay}
                  </span>
                </div>
                <p className="text-xs text-[#64748B] mt-0.5">{metricMeta.unitNote}</p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                {/* Supporting tabular figures */}
                <div className="flex items-center gap-5 text-xs border-r border-[#E2E8F0] pr-5">
                  <div>
                    <div className="text-[#64748B]">{metricMeta.secondaryLabel}</div>
                    <div className="font-mono-nums font-semibold text-[#0F172A] mt-0.5">
                      {activeDataset.secondaryDisplay}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#64748B]">{metricMeta.tertiaryLabel}</div>
                    <div className="font-mono-nums font-semibold text-[#0F172A] mt-0.5">
                      {activeDataset.tertiaryDisplay}
                    </div>
                  </div>
                </div>

                {/* Timeframe Segmented Control */}
                <div
                  role="group"
                  aria-label="Timeframe"
                  className="flex items-center p-0.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
                >
                  {TIMEFRAME_KEYS.map((tf) => {
                    const active = selectedTimeframe === tf;
                    return (
                      <button
                        key={tf}
                        type="button"
                        onClick={() => setSelectedTimeframe(tf)}
                        aria-pressed={active}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                          active
                            ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
                            : 'text-[#64748B] hover:text-[#0F172A] border border-transparent'
                        }`}
                      >
                        {t.dashboard.timeframes[tf]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Interactive SVG Line & Area Chart */}
            <div className="relative bg-[#F8FAFC]/60 border border-[#E2E8F0] rounded-lg p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs">
                <div className="flex items-center gap-4 text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-3 h-0.5 bg-[#10B981] inline-block" aria-hidden="true" />
                    <span>{t.dashboard.chartPrimaryLegend}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="w-3 h-0.5 border-t border-dashed border-[#94A3B8] inline-block"
                      aria-hidden="true"
                    />
                    <span>{t.dashboard.chartComparisonLegend}</span>
                  </span>
                </div>

                {activePoint && (
                  <div className="font-mono-nums text-xs text-[#0F172A] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-md">
                    <span className="text-[#64748B] mr-2">{activePoint.label}</span>
                    <span className="font-semibold">{formatPointValue(activePoint.primary)}</span>
                    <span className="text-[#94A3B8] mx-1.5">·</span>
                    <span className="text-[#64748B]">
                      {formatPointValue(activePoint.baseline)}
                    </span>
                  </div>
                )}
              </div>

              <svg
                viewBox={`0 0 ${chartWidth} ${chartHeight}`}
                className="w-full h-[190px] sm:h-[220px] overflow-visible"
                role="img"
                aria-label={metricMeta.label}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <defs>
                  <linearGradient id="ledgerAreaFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10B981" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#10B981" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Horizontal hairline gridlines & Y-axis ticks */}
                {yTicks.map((tickVal, idx) => {
                  const yPos =
                    padTop +
                    innerHeight -
                    ((tickVal - yTicks[0]) / Math.max(yTicks[yTicks.length - 1] - yTicks[0], 1)) *
                      innerHeight;
                  return (
                    <g key={idx}>
                      <line
                        x1={padLeft}
                        x2={chartWidth - padRight}
                        y1={yPos}
                        y2={yPos}
                        stroke="#E2E8F0"
                        strokeWidth="1"
                      />
                      <text
                        x={padLeft - 10}
                        y={yPos + 4}
                        textAnchor="end"
                        className="fill-[#64748B] text-[10px] font-mono-nums"
                      >
                        {formatAxisValue(tickVal)}
                      </text>
                    </g>
                  );
                })}

                {/* Area fill */}
                <path d={areaPath} fill="url(#ledgerAreaFill)" />

                {/* Prior period baseline */}
                <path
                  d={baselineLinePath}
                  fill="none"
                  stroke="#94A3B8"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Primary emerald line */}
                <path
                  d={primaryLinePath}
                  fill="none"
                  stroke="#10B981"
                  strokeWidth="2.25"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Vertical hover guide */}
                {activeCoord && (
                  <line
                    x1={activeCoord.x}
                    x2={activeCoord.x}
                    y1={padTop}
                    y2={padTop + innerHeight}
                    stroke="#CBD5E1"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                )}

                {/* Interactive data points + X-axis labels */}
                {primaryCoords.map((coord, idx) => {
                  const isActive = idx === activePointIndex;
                  return (
                    <g key={activeDataset.points[idx].label}>
                      <text
                        x={coord.x}
                        y={chartHeight - 6}
                        textAnchor="middle"
                        className={`text-[10px] font-mono-nums ${
                          isActive ? 'fill-[#0F172A] font-semibold' : 'fill-[#64748B]'
                        }`}
                      >
                        {activeDataset.points[idx].label}
                      </text>

                      {/* Invisible wide hit zone for smooth hover */}
                      <rect
                        x={coord.x - 28}
                        y={padTop}
                        width={56}
                        height={innerHeight + 20}
                        fill="transparent"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onClick={() => setHoveredIndex(idx)}
                      />

                      <circle
                        cx={coord.x}
                        cy={coord.y}
                        r={isActive ? 5 : 3}
                        fill={isActive ? '#10B981' : '#FFFFFF'}
                        stroke="#10B981"
                        strokeWidth={isActive ? 2 : 1.75}
                      />
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* Continuous Ledger Stream Table */}
          <div className="p-4 sm:p-6 bg-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <h3 className="text-sm font-semibold text-[#0F172A]">{t.dashboard.tableTitle}</h3>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative">
                  <Search
                    className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.dashboard.searchPlaceholder}
                    aria-label={t.dashboard.searchPlaceholder}
                    className="pl-8 pr-3 py-1.5 text-xs bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#10B981] focus:bg-white w-48 sm:w-56"
                  />
                </div>

                <div
                  role="group"
                  aria-label="Reconciliation status filter"
                  className="flex items-center p-0.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
                >
                  {(
                    [
                      ['all', t.dashboard.statusFilterAll],
                      ['reconciled', t.dashboard.statusFilterMatched],
                      ['review', t.dashboard.statusFilterReview],
                    ] as const
                  ).map(([val, label]) => {
                    const active = statusFilter === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setStatusFilter(val)}
                        aria-pressed={active}
                        className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                          active
                            ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
                            : 'text-[#64748B] hover:text-[#0F172A] border border-transparent'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {visibleTransactions.length === 0 ? (
              <div className="py-10 px-4 text-center border border-dashed border-[#E2E8F0] rounded-lg bg-[#F8FAFC]/50">
                <p className="text-sm font-medium text-[#0F172A]">{t.dashboard.emptyStateTitle}</p>
                <p className="text-xs text-[#64748B] mt-1">{t.dashboard.emptyStateBody}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setStatusFilter('all');
                  }}
                  className="mt-3 px-3 py-1.5 text-xs font-medium text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg hover:bg-[#F8FAFC] cursor-pointer"
                >
                  {t.dashboard.clearFilters}
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto border border-[#E2E8F0] rounded-lg">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-medium text-[#64748B]">
                      <th className="py-2.5 px-3.5 whitespace-nowrap">{t.dashboard.columns.date}</th>
                      <th className="py-2.5 px-3.5 whitespace-nowrap">
                        {t.dashboard.columns.counterparty}
                      </th>
                      <th className="py-2.5 px-3.5 whitespace-nowrap">
                        {t.dashboard.columns.entity}
                      </th>
                      <th className="py-2.5 px-3.5 whitespace-nowrap">
                        {t.dashboard.columns.category}
                      </th>
                      <th className="py-2.5 px-3.5 whitespace-nowrap">
                        {t.dashboard.columns.status}
                      </th>
                      <th className="py-2.5 px-3.5 text-right whitespace-nowrap">
                        {t.dashboard.columns.amount}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0] text-xs">
                    {visibleTransactions.map((tx) => {
                      const isEuDisplay =
                        selectedEntity === 'eu' ||
                        (selectedEntity === 'all' && tx.entityKey === 'eu');
                      const rawAmount = isEuDisplay ? tx.amountEur : tx.amountUsd;
                      const formattedAmount = `${rawAmount >= 0 ? '+' : '-'}${
                        isEuDisplay ? '€' : '$'
                      }${Math.abs(rawAmount).toLocaleString('en-US')}`;

                      return (
                        <tr key={tx.id} className="hover:bg-[#F8FAFC]/80 transition-colors">
                          <td className="py-2.5 px-3.5 font-mono-nums text-[#64748B] whitespace-nowrap">
                            {tx.date}
                          </td>
                          <td className="py-2.5 px-3.5 font-medium text-[#0F172A] whitespace-nowrap">
                            {tx.counterparty}
                          </td>
                          <td className="py-2.5 px-3.5 text-[#475569] whitespace-nowrap">
                            {tx.entity}
                          </td>
                          <td className="py-2.5 px-3.5 text-[#64748B] whitespace-nowrap">
                            {tx.category}
                          </td>
                          <td className="py-2.5 px-3.5 whitespace-nowrap">
                            {tx.status === 'reconciled' ? (
                              <span className="inline-flex items-center gap-1.5 text-[#047857] font-medium">
                                <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.dashboard.statuses.reconciled}</span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() =>
                                  setReconciledOverrides((prev) => ({ ...prev, [tx.id]: true }))
                                }
                                title="Click to mark reconciled"
                                className="inline-flex items-center gap-1.5 text-[#B45309] hover:text-[#047857] font-medium underline underline-offset-2 decoration-dotted cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded"
                              >
                                <AlertCircle className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.dashboard.statuses.review}</span>
                              </button>
                            )}
                          </td>
                          <td
                            className={`py-2.5 px-3.5 text-right font-mono-nums font-medium whitespace-nowrap ${
                              rawAmount >= 0 ? 'text-[#047857]' : 'text-[#0F172A]'
                            }`}
                          >
                            {formattedAmount}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
