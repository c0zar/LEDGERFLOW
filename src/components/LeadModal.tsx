import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import type { TranslationContent } from '../data/translations';

interface LeadModalProps {
  open: boolean;
  mode: 'trial' | 'demo';
  selectedPlan: string | null;
  roiSummary: string | null;
  t: TranslationContent['modal'];
  onClose: () => void;
}

const ERP_OPTIONS = ['NetSuite', 'Xero', 'QuickBooks Online', 'SAP S/4HANA', 'DATEV / Lexware', 'Other'];

export function LeadModal({
  open,
  mode,
  selectedPlan,
  roiSummary,
  t,
  onClose,
}: LeadModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [erp, setErp] = useState(ERP_OPTIONS[0]);
  const [errors, setErrors] = useState<{ name?: string; email?: string; company?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
    setSubmitted(false);
    setErrors({});
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; company?: string } = {};

    if (!name.trim()) {
      nextErrors.name = t.errors.nameRequired;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = t.errors.emailInvalid;
    }
    if (!company.trim()) {
      nextErrors.company = t.errors.companyRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F172A]/40 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-white border border-[#E2E8F0] rounded-xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.18)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between gap-4 bg-[#F8FAFC]">
          <h2 id="modal-title" className="font-display text-base font-semibold text-[#0F172A]">
            {mode === 'trial' ? t.titleTrial : t.titleDemo}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.cancel}
            className="p-1.5 text-[#64748B] hover:text-[#0F172A] rounded-lg hover:bg-white border border-transparent hover:border-[#E2E8F0] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="p-6 sm:p-8 text-center">
            <div className="w-11 h-11 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[#0F172A]">
              {t.successTitle}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#475569]">{t.successBody}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-5 py-2.5 text-sm font-medium text-white bg-[#0F172A] hover:bg-[#1E293B] rounded-lg transition-colors cursor-pointer"
            >
              {t.close}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="p-6 space-y-4">
            <p className="text-xs leading-relaxed text-[#475569]">{t.subtitle}</p>

            {(selectedPlan || roiSummary) && (
              <div className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-lg space-y-1.5 text-xs">
                {selectedPlan && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#64748B]">{t.planLabel}</span>
                    <span className="font-semibold text-[#0F172A]">{selectedPlan}</span>
                  </div>
                )}
                {roiSummary && (
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[#64748B]">{t.roiSummaryLabel}</span>
                    <span className="font-mono-nums font-semibold text-[#047857]">
                      {roiSummary}
                    </span>
                  </div>
                )}
              </div>
            )}

            <div>
              <label htmlFor="lead-name" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                {t.nameLabel}
              </label>
              <input
                id="lead-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              />
              {errors.name && <p className="mt-1 text-xs text-[#DC2626]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="lead-email" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                {t.emailLabel}
              </label>
              <input
                id="lead-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
              />
              {errors.email && <p className="mt-1 text-xs text-[#DC2626]">{errors.email}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="lead-company"
                  className="block text-xs font-medium text-[#0F172A] mb-1.5"
                >
                  {t.companyLabel}
                </label>
                <input
                  id="lead-company"
                  type="text"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={t.companyPlaceholder}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                />
                {errors.company && <p className="mt-1 text-xs text-[#DC2626]">{errors.company}</p>}
              </div>

              <div>
                <label htmlFor="lead-erp" className="block text-xs font-medium text-[#0F172A] mb-1.5">
                  {t.erpLabel}
                </label>
                <select
                  id="lead-erp"
                  value={erp}
                  onChange={(e) => setErp(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-white border border-[#E2E8F0] rounded-lg text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-[#10B981]"
                >
                  {ERP_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] bg-white border border-[#E2E8F0] rounded-lg cursor-pointer"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#047857] hover:bg-[#065F46] rounded-lg transition-colors cursor-pointer"
              >
                {t.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
