import { useState } from 'react';
import type { TranslationContent } from '../data/translations';

interface ProofAndCapabilitiesProps {
  t: TranslationContent['proof'];
}

function AvatarImage({ src, name }: { src: string; name: string }) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2);

  if (failed) {
    return (
      <div className="w-11 h-11 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center text-xs font-semibold text-[#0F172A] shrink-0">
        {initials}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-11 h-11 rounded-full object-cover border border-[#E2E8F0] shrink-0"
    />
  );
}

export function ProofAndCapabilities({ t }: ProofAndCapabilitiesProps) {
  return (
    <section id="capabilities" className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <h2
            style={{ textWrap: 'balance' }}
            className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
          >
            {t.heading}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">{t.subheading}</p>
        </div>

        {/* Quantified Proof Strip */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 bg-white border border-[#E2E8F0] rounded-xl divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
          {t.stats.map((stat) => (
            <div key={stat.label} className="p-6">
              <div className="font-mono-nums text-3xl sm:text-4xl font-semibold tracking-tight text-[#0F172A]">
                {stat.value}
              </div>
              <div className="mt-2 text-sm font-semibold text-[#0F172A]">{stat.label}</div>
              <p className="mt-1 text-xs leading-relaxed text-[#64748B]">{stat.context}</p>
            </div>
          ))}
        </div>

        {/* Asymmetric 12-Column Mechanism Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {t.mechanisms.map((mech, idx) => {
            // Asymmetric spans: 7 / 5 on row 1, 5 / 7 on row 2
            const spanClass =
              idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
            return (
              <article
                key={mech.index}
                className={`${spanClass} bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-nums text-xs font-semibold text-[#047857]">
                      {mech.index}
                    </span>
                    <div className="text-xs text-[#64748B] font-mono-nums">
                      <span>{mech.metricLabel}</span>
                      <span className="mx-1.5 text-[#CBD5E1]" aria-hidden="true">
                        ·
                      </span>
                      <span className="font-semibold text-[#0F172A]">{mech.metricValue}</span>
                    </div>
                  </div>
                  <h3 className="mt-4 font-display text-lg sm:text-xl font-semibold tracking-tight text-[#0F172A]">
                    {mech.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {mech.description}
                  </p>
                </div>

                {/* Subtle architectural rule visualizer */}
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5 flex-1">
                    <span className="h-1.5 w-12 rounded-full bg-[#10B981]" />
                    <span className="h-1.5 w-8 rounded-full bg-[#E2E8F0]" />
                    <span className="h-1.5 flex-1 rounded-full bg-[#F1F5F9]" />
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Attributable Customer Testimonials */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          {t.testimonials.map((item) => (
            <figure
              key={item.name}
              className="bg-white border border-[#E2E8F0] rounded-xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#047857] mb-3">{item.outcome}</p>
                <blockquote className="text-sm sm:text-base leading-relaxed text-[#0F172A]">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 pt-5 border-t border-[#E2E8F0] flex items-center gap-3.5">
                <AvatarImage src={item.avatar} name={item.name} />
                <div>
                  <div className="text-sm font-semibold text-[#0F172A]">{item.name}</div>
                  <div className="text-xs text-[#64748B]">
                    <span>{item.role}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.company}</span>
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
