export type MetricKey = 'cashflow' | 'arr' | 'burn' | 'margin';
export type TimeframeKey = '30d' | '90d' | '12m' | 'ytd';
export type EntityKey = 'all' | 'us' | 'eu';

export interface ChartPoint {
  label: string;
  primary: number;
  baseline: number;
}

export interface MetricDataset {
  primaryDisplay: string;
  deltaDisplay: string;
  deltaPositive: boolean;
  secondaryDisplay: string;
  tertiaryDisplay: string;
  points: ChartPoint[];
  formatType: 'currency' | 'percent';
}

export interface LedgerTransaction {
  id: string;
  date: string;
  counterparty: string;
  entity: 'US Inc' | 'DE GmbH';
  entityKey: 'us' | 'eu';
  category: string;
  status: 'reconciled' | 'review';
  amountUsd: number;
  amountEur: number;
}

const BASE_SERIES: Record<
  MetricKey,
  Record<TimeframeKey, { labels: string[]; values: number[]; baselines: number[]; delta: string; positive: boolean; secRatio: number; terRatio: number }>
> = {
  cashflow: {
    '30d': {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      values: [112000, 138000, 129000, 164000, 178000, 214500],
      baselines: [96000, 110000, 115000, 134000, 146000, 168000],
      delta: '+27.6%',
      positive: true,
      secRatio: 1.82,
      terRatio: 0.82,
    },
    '90d': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [340000, 392000, 418000, 465000, 512000, 584000],
      baselines: [295000, 325000, 348000, 390000, 422000, 460000],
      delta: '+26.9%',
      positive: true,
      secRatio: 1.74,
      terRatio: 0.74,
    },
    '12m': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4', 'Q1*', 'Q2*'],
      values: [890000, 1040000, 1185000, 1420000, 1610000, 1890000],
      baselines: [760000, 880000, 960000, 1120000, 1290000, 1480000],
      delta: '+31.4%',
      positive: true,
      secRatio: 1.68,
      terRatio: 0.68,
    },
    ytd: {
      labels: ['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
      values: [410000, 580000, 740000, 920000, 1150000, 1420000],
      baselines: [350000, 460000, 610000, 760000, 910000, 1110000],
      delta: '+28.2%',
      positive: true,
      secRatio: 1.71,
      terRatio: 0.71,
    },
  },
  arr: {
    '30d': {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      values: [14200000, 14380000, 14510000, 14690000, 14840000, 15120000],
      baselines: [13100000, 13250000, 13410000, 13580000, 13720000, 13900000],
      delta: '+8.8%',
      positive: true,
      secRatio: 1.18,
      terRatio: 0.14,
    },
    '90d': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [12900000, 13350000, 13800000, 14220000, 14680000, 15120000],
      baselines: [10800000, 11150000, 11490000, 11820000, 12180000, 12550000],
      delta: '+20.5%',
      positive: true,
      secRatio: 1.21,
      terRatio: 0.17,
    },
    '12m': {
      labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      values: [10400000, 11250000, 12180000, 12900000, 13800000, 15120000],
      baselines: [8200000, 8850000, 9450000, 10100000, 10750000, 11600000],
      delta: '+30.3%',
      positive: true,
      secRatio: 1.24,
      terRatio: 0.22,
    },
    ytd: {
      labels: ['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
      values: [10850000, 11720000, 12540000, 13350000, 14220000, 15120000],
      baselines: [8500000, 9100000, 9750000, 10450000, 11150000, 11900000],
      delta: '+27.1%',
      positive: true,
      secRatio: 1.22,
      terRatio: 0.19,
    },
  },
  burn: {
    '30d': {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      values: [92000, 88500, 86000, 82400, 79200, 74800],
      baselines: [112000, 109000, 106500, 104000, 101000, 98500],
      delta: '-24.1%',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    '90d': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [118000, 109000, 101000, 94500, 83000, 74800],
      baselines: [134000, 129000, 124000, 119000, 115000, 110000],
      delta: '-32.0%',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    '12m': {
      labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      values: [148000, 139000, 128000, 118000, 101000, 74800],
      baselines: [165000, 158000, 152000, 145000, 139000, 132000],
      delta: '-43.3%',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    ytd: {
      labels: ['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
      values: [142000, 132000, 121000, 109000, 94500, 74800],
      baselines: [160000, 154000, 148000, 141000, 134000, 128000],
      delta: '-41.6%',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
  },
  margin: {
    '30d': {
      labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
      values: [76.4, 77.1, 77.8, 78.4, 79.1, 79.8],
      baselines: [73.2, 73.6, 74.0, 74.3, 74.5, 74.8],
      delta: '+5.0 pts',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    '90d': {
      labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      values: [74.5, 75.4, 76.2, 77.5, 78.6, 79.8],
      baselines: [71.8, 72.1, 72.6, 73.0, 73.4, 73.9],
      delta: '+5.9 pts',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    '12m': {
      labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
      values: [71.2, 72.4, 73.8, 74.5, 76.2, 79.8],
      baselines: [68.4, 69.0, 69.8, 70.5, 71.2, 72.0],
      delta: '+7.8 pts',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
    ytd: {
      labels: ['Feb', 'Apr', 'Jun', 'Aug', 'Oct', 'Dec'],
      values: [71.8, 73.1, 74.2, 75.4, 77.5, 79.8],
      baselines: [68.9, 69.5, 70.2, 71.0, 71.8, 72.4],
      delta: '+7.4 pts',
      positive: true,
      secRatio: 0,
      terRatio: 0,
    },
  },
};

export function formatMoney(amount: number, entity: EntityKey): string {
  const symbol = entity === 'eu' ? '€' : '$';
  const abs = Math.abs(amount);
  const sign = amount < 0 ? '-' : '';
  if (abs >= 1_000_000) {
    return `${sign}${symbol}${(abs / 1_000_000).toFixed(2)}M`;
  }
  return `${sign}${symbol}${Math.round(abs).toLocaleString('en-US')}`;
}

export function getMetricDataset(
  metric: MetricKey,
  timeframe: TimeframeKey,
  entity: EntityKey
): MetricDataset {
  const raw = BASE_SERIES[metric][timeframe];
  const multiplier = entity === 'all' ? 1 : entity === 'us' ? 0.62 : 0.35;
  const marginShift = entity === 'all' ? 0 : entity === 'us' ? 1.4 : -1.8;

  const points: ChartPoint[] = raw.labels.map((label, idx) => {
    if (metric === 'margin') {
      return {
        label,
        primary: Number((raw.values[idx] + marginShift).toFixed(1)),
        baseline: Number((raw.baselines[idx] + marginShift).toFixed(1)),
      };
    }
    return {
      label,
      primary: Math.round(raw.values[idx] * multiplier),
      baseline: Math.round(raw.baselines[idx] * multiplier),
    };
  });

  const latest = points[points.length - 1].primary;

  if (metric === 'cashflow') {
    const grossInflow = Math.round(latest * raw.secRatio);
    const outflow = Math.round(latest * raw.terRatio);
    return {
      primaryDisplay: formatMoney(latest, entity),
      deltaDisplay: raw.delta,
      deltaPositive: raw.positive,
      secondaryDisplay: formatMoney(grossInflow, entity),
      tertiaryDisplay: formatMoney(outflow, entity),
      points,
      formatType: 'currency',
    };
  }

  if (metric === 'arr') {
    const nrr = entity === 'eu' ? '116.4%' : entity === 'us' ? '121.8%' : '119.6%';
    const expansion = Math.round(latest * raw.terRatio);
    return {
      primaryDisplay: formatMoney(latest, entity),
      deltaDisplay: raw.delta,
      deltaPositive: raw.positive,
      secondaryDisplay: nrr,
      tertiaryDisplay: formatMoney(expansion, entity),
      points,
      formatType: 'currency',
    };
  }

  if (metric === 'burn') {
    const reserves = Math.round((entity === 'all' ? 6_840_000 : entity === 'us' ? 4_240_000 : 2_390_000));
    const runwayMonths = Math.round(reserves / latest);
    return {
      primaryDisplay: formatMoney(latest, entity),
      deltaDisplay: raw.delta,
      deltaPositive: raw.positive,
      secondaryDisplay: `${runwayMonths} mo`,
      tertiaryDisplay: formatMoney(reserves, entity),
      points,
      formatType: 'currency',
    };
  }

  // Gross margin
  const recRev = Math.round((entity === 'all' ? 1_260_000 : entity === 'us' ? 781_000 : 441_000));
  const cogs = Math.round(recRev * (1 - latest / 100));
  return {
    primaryDisplay: `${latest.toFixed(1)}%`,
    deltaDisplay: raw.delta,
    deltaPositive: raw.positive,
    secondaryDisplay: formatMoney(recRev, entity),
    tertiaryDisplay: formatMoney(cogs, entity),
    points,
    formatType: 'percent',
  };
}

export const LEDGER_TRANSACTIONS: LedgerTransaction[] = [
  {
    id: 'TX-9482',
    date: '2026-12-05',
    counterparty: 'Stripe Settlement Batch #412',
    entity: 'US Inc',
    entityKey: 'us',
    category: '4010 · Subscription Revenue',
    status: 'reconciled',
    amountUsd: 142850,
    amountEur: 131420,
  },
  {
    id: 'TX-9481',
    date: '2026-12-05',
    counterparty: 'Amazon Web Services EMEA',
    entity: 'DE GmbH',
    entityKey: 'eu',
    category: '5120 · Cloud Infrastructure',
    status: 'reconciled',
    amountUsd: -18420,
    amountEur: -16945,
  },
  {
    id: 'TX-9480',
    date: '2026-12-04',
    counterparty: 'Nordex Logistics Annual Renewal',
    entity: 'DE GmbH',
    entityKey: 'eu',
    category: '4010 · Enterprise Contracts',
    status: 'reconciled',
    amountUsd: 68400,
    amountEur: 62930,
  },
  {
    id: 'TX-9479',
    date: '2026-12-04',
    counterparty: 'Snowflake Computing Inc.',
    entity: 'US Inc',
    entityKey: 'us',
    category: '5125 · Data Warehouse COGS',
    status: 'review',
    amountUsd: -12940,
    amountEur: -11905,
  },
  {
    id: 'TX-9478',
    date: '2026-12-03',
    counterparty: 'Personio Payroll Clearing DE',
    entity: 'DE GmbH',
    entityKey: 'eu',
    category: '6200 · Salaries & Benefits',
    status: 'reconciled',
    amountUsd: -94100,
    amountEur: -86570,
  },
  {
    id: 'TX-9477',
    date: '2026-12-02',
    counterparty: 'Meridian Capital SaaS Billing',
    entity: 'US Inc',
    entityKey: 'us',
    category: '4010 · Enterprise Contracts',
    status: 'reconciled',
    amountUsd: 96000,
    amountEur: 88320,
  },
];
