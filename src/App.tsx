import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ModularAdvantage } from './components/ModularAdvantage';
import { SectorShowcase } from './components/SectorShowcase';
import { SpecialismsMatrix } from './components/SpecialismsMatrix';
import { SearchMethodology } from './components/SearchMethodology';
import {
  HiringEstimator,
  type EstimatorConsultationPayload,
} from './components/HiringEstimator';
import { InsightsSection } from './components/InsightsSection';
import { Footer } from './components/Footer';
import {
  ClientBriefModal,
  type ClientBriefPrefill,
} from './components/ClientBriefModal';
import { CandidateDrawer } from './components/CandidateDrawer';
import { NAV_LINKS, type SpecialismId } from './data/siteData';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('why-modular');
  const [activeSpecialism, setActiveSpecialism] =
    useState<SpecialismId>('executive');
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientPrefill, setClientPrefill] =
    useState<ClientBriefPrefill | null>(null);
  const [candidateDrawerOpen, setCandidateDrawerOpen] = useState(false);

  // Scroll-spy across core architectural sections
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const openClientBrief = (prefill: ClientBriefPrefill | null = null) => {
    setClientPrefill(prefill);
    setCandidateDrawerOpen(false);
    setClientModalOpen(true);
  };

  const openCandidateDrawer = () => {
    setClientModalOpen(false);
    setCandidateDrawerOpen(true);
  };

  const handleEstimatorConsultation = (
    payload: EstimatorConsultationPayload
  ) => {
    openClientBrief({
      system: payload.system,
      urgency: payload.urgency,
      seniority: payload.seniority,
      searchModel: payload.searchModel,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FA] text-[#062B49]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#062B49] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onOpenClientBrief={() => openClientBrief(null)}
        onOpenCandidateDrawer={openCandidateDrawer}
      />

      <main id="main-content" className="flex-1">
        <HeroSection
          onOpenClientBrief={() => openClientBrief(null)}
          onOpenCandidateDrawer={openCandidateDrawer}
        />

        <ModularAdvantage />

        <SectorShowcase
          onSelectSpecialism={setActiveSpecialism}
          onBriefProject={(verticalLabel, system) =>
            openClientBrief({ vertical: verticalLabel, system })
          }
        />

        <SpecialismsMatrix
          activeTab={activeSpecialism}
          onSelectTab={setActiveSpecialism}
          onBriefSpecialism={(verticalLabel) =>
            openClientBrief({ vertical: verticalLabel })
          }
        />

        <SearchMethodology onOpenClientBrief={() => openClientBrief(null)} />

        <HiringEstimator
          onLockConsultation={handleEstimatorConsultation}
          onOpenCandidateDrawer={openCandidateDrawer}
        />

        <InsightsSection onOpenClientBrief={() => openClientBrief(null)} />
      </main>

      <Footer
        onSelectSpecialism={setActiveSpecialism}
        onOpenClientBrief={() => openClientBrief(null)}
        onOpenCandidateDrawer={openCandidateDrawer}
      />

      <ClientBriefModal
        isOpen={clientModalOpen}
        prefill={clientPrefill}
        onClose={() => setClientModalOpen(false)}
      />

      <CandidateDrawer
        isOpen={candidateDrawerOpen}
        onClose={() => setCandidateDrawerOpen(false)}
      />
    </div>
  );
}

export default App;
