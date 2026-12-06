import type { Language, TranslationContent } from '../data/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  t: TranslationContent['nav'];
  onOpenModal: (mode: 'trial' | 'demo') => void;
}

const LANGUAGES: Language[] = ['en', 'de', 'fr'];

export function Navbar({ lang, onChangeLang, t, onOpenModal }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#0F172A] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] rounded"
        >
          LEDGERFLOW
        </a>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475569]"
        >
          <a
            href="#preview"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#10B981] transition-colors whitespace-nowrap shrink-0"
          >
            {t.product}
          </a>
          <a
            href="#capabilities"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#10B981] transition-colors whitespace-nowrap shrink-0"
          >
            {t.capabilities}
          </a>
          <a
            href="#roi-calculator"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#10B981] transition-colors whitespace-nowrap shrink-0"
          >
            {t.roi}
          </a>
          <a
            href="#pricing"
            className="hover:text-[#0F172A] hover:underline underline-offset-4 decoration-[#10B981] transition-colors whitespace-nowrap shrink-0"
          >
            {t.pricing}
          </a>
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="flex items-center p-0.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg"
          >
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  aria-pressed={active}
                  className={`px-2 py-1 text-xs font-medium uppercase rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-xs border border-[#E2E8F0]'
                      : 'text-[#64748B] hover:text-[#0F172A] border border-transparent'
                  }`}
                >
                  {code}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpenModal('trial')}
            className="px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#10B981] focus-visible:ring-offset-2"
          >
            {t.cta}
          </button>
        </div>
      </div>
    </header>
  );
}
