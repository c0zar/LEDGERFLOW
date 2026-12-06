import { useState } from 'react';
import { Check } from 'lucide-react';
import type { Language, TranslationContent } from '../data/translations';

interface PricingSectionProps {
  t: TranslationContent['pricing'];
  lang: Language;
  onSelectPlan: (planLabel: string, mode: 'trial' | 'demo') => void;
}

export function PricingSection({ t, lang, onSelectPlan }: PricingSectionProps) {
  const [billing, setBilling] = useState<'monthly' | 'annual'>('annual');
  const currencySymbol = lang === 'en' ? '$' : '€';

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Header + Billing Toggle */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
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

          {/* Monthly / Annual Segmented Toggle */}
          <div
            role="group"
            aria-label="Billing frequency"
            className="inline-flex items-center p-1 bg-white border border-[#E2E8F0] rounded-lg self-start md:self-auto shrink-0"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              aria-pressed={billing === 'monthly'}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                billing === 'monthly'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              {t.monthly}
            </button>
            <button
              type="button"
              onClick={() => setBilling('annual')}
              aria-pressed={billing === 'annual'}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 inline-flex items-center gap-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                billing === 'annual'
                  ? 'bg-[#0F172A] text-white'
                  : 'text-[#475569] hover:text-[#0F172A]'
              }`}
            >
              <span>{t.annual}</span>
              <span
                className={`text-[11px] font-mono-nums ${
                  billing === 'annual' ? 'text-[#34D399]' : 'text-[#047857]'
                }`}
              >
                {t.annualDiscount}
              </span>
            </button>
          </div>
        </div>

        {/* 3 Pricing Tiers */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
          {t.tiers.map((tier) => {
            const activePrice =
              billing === 'annual' ? tier.annualPrice : tier.monthlyPrice;
            const isCustom = activePrice === null;
            const planDisplayLabel = `${tier.name} (${
              billing === 'annual' ? t.annual : t.monthly
            })`;

            return (
              <div
                key={tier.id}
                className={`rounded-xl p-6 sm:p-7 flex flex-col justify-between bg-white ${
                  tier.highlighted
                    ? 'border-2 border-[#10B981]'
                    : 'border border-[#E2E8F0]'
                }`}
              >
                <div>
                  <div className="text-xs font-medium text-[#64748B]">{tier.audience}</div>
                  <h3 className="mt-1.5 font-display text-xl font-bold text-[#0F172A]">
                    {tier.name}
                  </h3>

                  <div className="mt-5 pb-6 border-b border-[#E2E8F0]">
                    {isCustom ? (
                      <div className="font-display text-3xl font-bold text-[#0F172A]">
                        {t.customPrice}
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-mono-nums text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                          {currencySymbol}
                          {activePrice.toLocaleString('en-US')}
                        </span>
                        <span className="text-xs text-[#64748B]">{t.perMonth}</span>
                      </div>
                    )}
                    <div className="mt-1 text-xs text-[#64748B] min-h-[16px]">
                      {!isCustom && billing === 'annual' ? t.billedAnnually : '\u00A0'}
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3 text-sm text-[#334155]">
                    {tier.limits.map((limit) => (
                      <li key={limit} className="flex items-start gap-2.5">
                        <Check
                          className="w-4 h-4 text-[#047857] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectPlan(planDisplayLabel, isCustom ? 'demo' : 'trial')
                    }
                    className={`w-full px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2 ${
                      tier.highlighted
                        ? 'bg-[#047857] hover:bg-[#065F46] text-white'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    {tier.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Comparison Matrix Table */}
        <div className="mt-12 bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
          <div className="px-6 py-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-display text-sm font-semibold text-[#0F172A]">{t.matrixTitle}</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                  <th className="py-3.5 px-6">{t.matrixFeatureCol}</th>
                  {t.tiers.map((tier) => (
                    <th key={tier.id} className="py-3.5 px-6 whitespace-nowrap">
                      {tier.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] text-xs sm:text-sm">
                {t.matrixRows.map((row) => (
                  <tr key={row.feature} className="hover:bg-[#F8FAFC]/70 transition-colors">
                    <td className="py-3.5 px-6 font-medium text-[#0F172A]">{row.feature}</td>
                    <td className="py-3.5 px-6 font-mono-nums text-[#475569]">{row.starter}</td>
                    <td className="py-3.5 px-6 font-mono-nums font-medium text-[#0F172A]">
                      {row.growth}
                    </td>
                    <td className="py-3.5 px-6 font-mono-nums text-[#475569]">{row.enterprise}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
