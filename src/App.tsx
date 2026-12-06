import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroDashboardPreview } from './components/HeroDashboardPreview';
import { LeadModal } from './components/LeadModal';
import { Navbar } from './components/Navbar';
import { PricingSection } from './components/PricingSection';
import { ProofAndCapabilities } from './components/ProofAndCapabilities';
import { RoiCalculator } from './components/RoiCalculator';
import { TRANSLATIONS, type Language } from './data/translations';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'trial' | 'demo'>('trial');
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [roiSummary, setRoiSummary] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const handleOpenModal = (mode: 'trial' | 'demo') => {
    setModalMode(mode);
    setSelectedPlan(null);
    setRoiSummary(null);
    setModalOpen(true);
  };

  const handleReviewRoi = (summary: string) => {
    setModalMode('demo');
    setSelectedPlan(null);
    setRoiSummary(summary);
    setModalOpen(true);
  };

  const handleSelectPlan = (planLabel: string, mode: 'trial' | 'demo') => {
    setModalMode(mode);
    setSelectedPlan(planLabel);
    setRoiSummary(null);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F172A] flex flex-col">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        t={t.nav}
        onOpenModal={handleOpenModal}
      />

      <main className="flex-1">
        <HeroDashboardPreview t={t} onOpenModal={handleOpenModal} />
        <ProofAndCapabilities t={t.proof} />
        <RoiCalculator t={t.roi} lang={lang} onReviewRoi={handleReviewRoi} />
        <PricingSection t={t.pricing} lang={lang} onSelectPlan={handleSelectPlan} />
      </main>

      <Footer t={t.footer} lang={lang} onChangeLang={setLang} />

      <LeadModal
        open={modalOpen}
        mode={modalMode}
        selectedPlan={selectedPlan}
        roiSummary={roiSummary}
        t={t.modal}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
