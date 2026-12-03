import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { StrategicPillarsSection } from './components/StrategicPillarsSection';
import { OperationalImpactSection } from './components/OperationalImpactSection';
import { TrackRecordSection } from './components/TrackRecordSection';
import { RolesSection } from './components/RolesSection';
import {
  ProcessAndExpertise,
  type EstimatorConsultationPayload,
} from './components/ProcessAndExpertise';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import {
  ClientBriefModal,
  type ClientBriefPrefill,
} from './components/ClientBriefModal';
import { CandidateDrawer } from './components/CandidateDrawer';
import { NAV_LINKS, type SpecialismId } from './data/siteData';

export function App() {
  const [activeSection, setActiveSection] = useState<string>('about');
  const [activeSpecialism, setActiveSpecialism] =
    useState<SpecialismId>('executive');
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientPrefill, setClientPrefill] =
    useState<ClientBriefPrefill | null>(null);
  const [candidateDrawerOpen, setCandidateDrawerOpen] = useState(false);

  // Scroll-spy across core sections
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
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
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
      sector: payload.sector,
      placementType: payload.placementType,
      urgency: payload.urgency,
      seniority: payload.seniority,
      searchModel: payload.searchModel,
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#062B49]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#062B49] focus:text-white focus:text-sm focus:font-medium rounded-lg"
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

        <AboutSection
          onCheckAvailability={() =>
            openClientBrief({
              enquiryType: 'Sector Exclusivity & Availability Enquiry',
            })
          }
          onOpenClientBrief={() => openClientBrief(null)}
        />

        <StrategicPillarsSection
          onCommissionPillar={(searchModelLabel) =>
            openClientBrief({ searchModel: searchModelLabel })
          }
        />

        <OperationalImpactSection />

        <TrackRecordSection
          onBriefSimilarSearch={(verticalLabel, sector) =>
            openClientBrief({ vertical: verticalLabel, sector })
          }
        />

        <RolesSection
          activeTab={activeSpecialism}
          onSelectTab={setActiveSpecialism}
          onBriefRole={(verticalLabel, roleTitle) =>
            openClientBrief({ vertical: verticalLabel, roleTitle })
          }
          onBriefSector={(verticalLabel, sector) =>
            openClientBrief({ vertical: verticalLabel, sector })
          }
        />

        <ProcessAndExpertise onLockConsultation={handleEstimatorConsultation} />

        <FaqSection />
      </main>

      <Footer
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
