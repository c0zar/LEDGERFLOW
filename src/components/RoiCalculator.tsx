import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface RoiCalculatorProps {
  t: TranslationContent['roi'];
  lang: Language;
  onReviewRoi: (summary: string) => void;
}

export function RoiCalculator({ t, lang, onReviewRoi }: RoiCalculatorProps) {
  const [transactions, setTransactions] = useState(25000);
  const [teamSize, setTeamSize] = useState(5);
  const [entities, setEntities] = useState(4);
  const [closeDays, setCloseDays] = useState(11);

  const currencySymbol = lang === 'en' ? '$' : '€';

  const metrics = useMemo(() => {
    // Deterministic operational finance ROI model
    const baseHoursFromTx = (transactions / 1000) * 1.45;
    const entityCoordinationHours = entities * 6.5;
    const teamCloseHours = teamSize * closeDays * 1.35;
    const monthlyHoursSaved = Math.round(
      Math.min(teamSize * 125, (baseHoursFromTx + entityCoordinationHours + teamCloseHours) * 0.56)
    );

    const loadedHourlyRate = lang === 'en' ? 78 : 72;
    const annualLaborSaved = Math.round(monthlyHoursSaved * 12 * loadedHourlyRate);
    const annualErrorAvoidance = Math.round(transactions * 12 * 0.095 + entities * 1450);

    // Annualized Growth license baseline
    const annualPlatformCost = entities > 8 ? 24000 : entities > 2 ? 12360 : 4680;
    const netAnnualSavings = Math.max(0, annualLaborSaved + annualErrorAvoidance - annualPlatformCost);

    const projectedCloseDays = Number(Math.max(1.8, closeDays * 0.27).toFixed(1));
    const paybackMonths = Number(
      Math.max(0.6, annualPlatformCost / Math.max((annualLaborSaved + annualErrorAvoidance) / 12, 1)).toFixed(1)
    );

    const grossValue = annualLaborSaved + annualErrorAvoidance;
    const costSharePct = Math.min(45, Math.max(6, Math.round((annualPlatformCost / Math.max(grossValue, 1)) * 100)));

    return {
      monthlyHoursSaved,
      annualLaborSaved,
      annualErrorAvoidance,
      annualPlatformCost,
      netAnnualSavings,
      projectedCloseDays,
      paybackMonths,
      costSharePct,
    };
  }, [transactions, teamSize, entities, closeDays, lang]);

  const formatCurr = (val: number) => `${currencySymbol}${val.toLocaleString('en-US')}`;

  const sliderBackground = (value: number, min: number, max: number) => {
    const pct = ((value - min) / (max - min)) * 100;
    return `linear-gradient(to right, #10B981 0%, #10B981 ${pct}%, #E2E8F0 ${pct}%, #E2E8F0 100%)`;
  };

  const handleOpenRoiWalkthrough = () => {
    const summary = `${formatCurr(metrics.netAnnualSavings)} / yr (${metrics.monthlyHoursSaved} ${
      t.outputs.hoursUnit
    }, ${metrics.projectedCloseDays} ${t.outputs.daysUnit})`;
    onReviewRoi(summary);
  };

  return (
    <section id="roi-calculator" className="py-16 sm:py-24 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-sm font-medium text-[#047857] mb-2">{t.kicker}</p>
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
          >
            {t.heading}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#475569]">{t.subheading}</p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 border border-[#E2E8F0] rounded-xl overflow-hidden bg-white">
          {/* Left Column: 4 Interactive Sliders */}
          <div className="lg:col-span-6 p-6 sm:p-8 space-y-7 border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
            {/* Slider 1: Monthly Transactions */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="slider-transactions" className="text-sm font-medium text-[#0F172A]">
                  {t.sliders.transactions.label}
                </label>
                <span className="font-mono-nums text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                  {transactions.toLocaleString('en-US')}{' '}
                  <span className="text-xs font-normal text-[#64748B]">
                    {t.sliders.transactions.unit}
                  </span>
                </span>
              </div>
              <input
                id="slider-transactions"
                type="range"
                min={2000}
                max={100000}
                step={1000}
                value={transactions}
                onChange={(e) => setTransactions(Number(e.target.value))}
                style={{ background: sliderBackground(transactions, 2000, 100000) }}
                className="w-full ledger-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono-nums text-[#64748B]">
                <span>2,000</span>
                <span>100,000</span>
              </div>
            </div>

            {/* Slider 2: Team Size */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="slider-team" className="text-sm font-medium text-[#0F172A]">
                  {t.sliders.teamSize.label}
                </label>
                <span className="font-mono-nums text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                  {teamSize}{' '}
                  <span className="text-xs font-normal text-[#64748B]">
                    {t.sliders.teamSize.unit}
                  </span>
                </span>
              </div>
              <input
                id="slider-team"
                type="range"
                min={1}
                max={25}
                step={1}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                style={{ background: sliderBackground(teamSize, 1, 25) }}
                className="w-full ledger-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono-nums text-[#64748B]">
                <span>1</span>
                <span>25</span>
              </div>
            </div>

            {/* Slider 3: Legal Entities */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="slider-entities" className="text-sm font-medium text-[#0F172A]">
                  {t.sliders.entities.label}
                </label>
                <span className="font-mono-nums text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                  {entities}{' '}
                  <span className="text-xs font-normal text-[#64748B]">
                    {t.sliders.entities.unit}
                  </span>
                </span>
              </div>
              <input
                id="slider-entities"
                type="range"
                min={1}
                max={20}
                step={1}
                value={entities}
                onChange={(e) => setEntities(Number(e.target.value))}
                style={{ background: sliderBackground(entities, 1, 20) }}
                className="w-full ledger-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono-nums text-[#64748B]">
                <span>1</span>
                <span>20</span>
              </div>
            </div>

            {/* Slider 4: Current Month-End Close Days */}
            <div>
              <div className="flex items-baseline justify-between gap-4 mb-2.5">
                <label htmlFor="slider-close" className="text-sm font-medium text-[#0F172A]">
                  {t.sliders.closeDays.label}
                </label>
                <span className="font-mono-nums text-sm font-semibold text-[#0F172A] whitespace-nowrap">
                  {closeDays}{' '}
                  <span className="text-xs font-normal text-[#64748B]">
                    {t.sliders.closeDays.unit}
                  </span>
                </span>
              </div>
              <input
                id="slider-close"
                type="range"
                min={3}
                max={20}
                step={1}
                value={closeDays}
                onChange={(e) => setCloseDays(Number(e.target.value))}
                style={{ background: sliderBackground(closeDays, 3, 20) }}
                className="w-full ledger-slider"
              />
              <div className="mt-1.5 flex justify-between text-[11px] font-mono-nums text-[#64748B]">
                <span>3</span>
                <span>20</span>
              </div>
            </div>
          </div>

          {/* Right Column: Tabular ROI Readout */}
          <div className="lg:col-span-6 p-6 sm:p-8 bg-[#F8FAFC] flex flex-col justify-between">
            <div>
              <div className="pb-6 border-b border-[#E2E8F0]">
                <div className="text-xs font-medium text-[#64748B]">{t.outputs.annualSavings}</div>
                <div className="mt-1.5 font-mono-nums text-4xl sm:text-5xl font-bold tracking-tight text-[#0F172A]">
                  {formatCurr(metrics.netAnnualSavings)}
                </div>
                <div className="mt-1.5 text-xs text-[#047857] font-medium">
                  {t.outputs.annualSavingsNote}
                </div>
              </div>

              {/* 3 Secondary Output Metrics */}
              <div className="grid grid-cols-3 gap-4 py-6 border-b border-[#E2E8F0]">
                <div>
                  <div className="text-xs text-[#64748B]">{t.outputs.hoursReclaimed}</div>
                  <div className="mt-1 font-mono-nums text-lg sm:text-xl font-semibold text-[#0F172A]">
                    {metrics.monthlyHoursSaved}{' '}
                    <span className="text-xs font-normal text-[#64748B]">
                      {t.outputs.hoursUnit}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">{t.outputs.newCloseTime}</div>
                  <div className="mt-1 font-mono-nums text-lg sm:text-xl font-semibold text-[#047857]">
                    {metrics.projectedCloseDays}{' '}
                    <span className="text-xs font-normal text-[#64748B]">
                      {t.outputs.daysUnit}
                    </span>
                  </div>
                  <div className="text-[11px] font-mono-nums text-[#64748B]">
                    {t.outputs.fromDaysPrefix} {closeDays}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-[#64748B]">{t.outputs.paybackPeriod}</div>
                  <div className="mt-1 font-mono-nums text-lg sm:text-xl font-semibold text-[#0F172A]">
                    {metrics.paybackMonths}{' '}
                    <span className="text-xs font-normal text-[#64748B]">
                      {t.outputs.monthsUnit}
                    </span>
                  </div>
                </div>
              </div>

              {/* Annual Value Breakdown */}
              <div className="py-6">
                <div className="text-xs font-semibold text-[#0F172A] mb-3">
                  {t.outputs.breakdownTitle}
                </div>

                {/* Proportional Cost vs Return Bar */}
                <div
                  className="h-2.5 w-full rounded-full bg-[#10B981] overflow-hidden flex mb-4"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#0F172A]"
                    style={{ width: `${metrics.costSharePct}%` }}
                  />
                </div>

                <dl className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#475569]">{t.outputs.laborSavedLabel}</dt>
                    <dd className="font-mono-nums font-medium text-[#0F172A]">
                      +{formatCurr(metrics.annualLaborSaved)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#475569]">{t.outputs.errorAvoidanceLabel}</dt>
                    <dd className="font-mono-nums font-medium text-[#0F172A]">
                      +{formatCurr(metrics.annualErrorAvoidance)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-[#475569]">{t.outputs.platformCostLabel}</dt>
                    <dd className="font-mono-nums font-medium text-[#64748B]">
                      -{formatCurr(metrics.annualPlatformCost)}
                    </dd>
                  </div>
                  <div className="pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                    <dt className="font-semibold text-[#0F172A]">{t.outputs.netGainLabel}</dt>
                    <dd className="font-mono-nums font-semibold text-[#047857]">
                      {formatCurr(metrics.netAnnualSavings)}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenRoiWalkthrough}
              className="w-full px-4 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors inline-flex items-center justify-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
            >
              <span>{t.outputs.cta}</span>
              <ArrowUpRight className="w-4 h-4 text-[#10B981]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
