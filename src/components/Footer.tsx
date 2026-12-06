import type { Language, TranslationContent } from '../data/translations';

interface FooterProps {
  t: TranslationContent['footer'];
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

const LANGUAGES: Language[] = ['en', 'de', 'fr'];

export function Footer({ t, lang, onChangeLang }: FooterProps) {
  return (
    <footer className="bg-white py-12 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E2E8F0]">
          <div className="md:col-span-5">
            <a
              href="#top"
              className="font-display text-lg font-bold tracking-tight text-[#0F172A]"
            >
              LEDGERFLOW
            </a>
            <p className="mt-3 text-sm text-[#475569] max-w-sm leading-relaxed">{t.tagline}</p>
            <div className="mt-5 flex items-center gap-1.5">
              {LANGUAGES.map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => onChangeLang(code)}
                  className={`px-2.5 py-1 text-xs font-medium uppercase rounded-md border transition-colors cursor-pointer ${
                    lang === code
                      ? 'bg-[#0F172A] text-white border-[#0F172A]'
                      : 'bg-white text-[#64748B] border-[#E2E8F0] hover:text-[#0F172A]'
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0F172A]">{t.columns.product}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a href="#preview" className="hover:text-[#0F172A] transition-colors">
                  {t.links.overview}
                </a>
              </li>
              <li>
                <a href="#capabilities" className="hover:text-[#0F172A] transition-colors">
                  {t.links.api}
                </a>
              </li>
              <li>
                <a href="#roi-calculator" className="hover:text-[#0F172A] transition-colors">
                  {t.links.roi}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#0F172A] transition-colors">
                  {t.links.pricing}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold text-[#0F172A]">{t.columns.company}</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#475569]">
              <li>
                <a href="#capabilities" className="hover:text-[#0F172A] transition-colors">
                  {t.links.security}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#0F172A] transition-colors">
                  {t.links.privacy}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#0F172A] transition-colors">
                  {t.links.terms}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-[#0F172A]">{t.columns.compliance}</h3>
            <div className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-xs text-[#64748B]">
              {t.complianceItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>{t.copyright}</p>
          <p className="font-mono-nums">USD · EUR · GBP · CHF</p>
        </div>
      </div>
    </footer>
  );
}
