import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExclusivityStrip } from './components/ExclusivityStrip';
import { EditorialThesis } from './components/EditorialThesis';
import { ModularAdvantage } from './components/ModularAdvantage';
import { SectorShowcase } from './components/SectorShowcase';
import { SpecialismsMatrix } from './components/SpecialismsMatrix';
import {
  HiringEstimator,
  type EstimatorConsultationPayload,
} from './components/HiringEstimator';
import { AccreditationBand } from './components/AccreditationBand';
import { SearchMethodology } from './components/SearchMethodology';
import { SeniorityCoverage } from './components/SeniorityCoverage';
import { InsightsSection } from './components/InsightsSection';
import { FaqSection } from './components/FaqSection';
import { PreFooterCta } from './components/PreFooterCta';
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
    useState<SpecialismId>('site-delivery');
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
        onSelectSpecialism={setActiveSpecialism}
        onOpenClientBrief={() => openClientBrief(null)}
        onOpenCandidateDrawer={openCandidateDrawer}
      />

      <main id="main-content" className="flex-1">
        {/* Band 1: Full-Bleed Dark Navy Hero + Featured Volumetric Showcase */}
        <HeroSection
          onOpenClientBrief={() => openClientBrief(null)}
          onOpenCandidateDrawer={openCandidateDrawer}
        />

        {/* Band 2: Principle 01 Exclusivity Strip */}
        <ExclusivityStrip onCheckAvailability={() => openClientBrief(null)} />

        {/* Band 3: Editorial Thesis Split */}
        <EditorialThesis />

        {/* Band 4: Modular Advantage + Hiring Challenge Diagnostic Table */}
        <ModularAdvantage />

        {/* Band 5: Real-World Offsite Delivery Showcase + Build Lightbox */}
        <SectorShowcase
          onSelectSpecialism={setActiveSpecialism}
          onBriefProject={(verticalLabel, system) =>
            openClientBrief({ vertical: verticalLabel, system })
          }
        />

        {/* Band 6: 4-Vertical Specialisms Matrix + Complete Role Directory */}
        <SpecialismsMatrix
          activeTab={activeSpecialism}
          onSelectTab={setActiveSpecialism}
          onBriefSpecialism={(verticalLabel) =>
            openClientBrief({ vertical: verticalLabel })
          }
          onBriefRole={(verticalLabel, roleTitle) =>
            openClientBrief({ vertical: verticalLabel, roleTitle })
          }
        />

        {/* Band 7: Dark Blueprint Talent Calibration Tool + Quick Capture */}
        <HiringEstimator onLockConsultation={handleEstimatorConsultation} />

        {/* Band 8: Regulatory & Technical Accreditation Assurance */}
        <AccreditationBand />

        {/* Band 9: 4-Stage Precision Search Methodology ("Get Ready: Get Set") */}
        <SearchMethodology onOpenClientBrief={() => openClientBrief(null)} />

        {/* Band 10: Who We Place (Seniority Coverage + Passive Talent Callout) */}
        <SeniorityCoverage
          onOpenCandidateDrawer={openCandidateDrawer}
          onOpenClientBrief={() => openClientBrief(null)}
        />

        {/* Band 11: Sector Intelligence Briefings */}
        <InsightsSection onOpenClientBrief={() => openClientBrief(null)} />

        {/* Band 12: Frequently Asked Questions */}
        <FaqSection />

        {/* Band 13: Pre-Footer Precision Teal CTA Banner */}
        <PreFooterCta
          onOpenClientBrief={() => openClientBrief(null)}
          onOpenCandidateDrawer={openCandidateDrawer}
        />
      </main>

      {/* Band 14: Deep Midnight Navy Footer */}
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
