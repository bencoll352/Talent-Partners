import { useCallback, useEffect, useState } from 'react';
import {
  CandidateDrawer,
  type CandidateDrawerPrefill,
} from './components/CandidateDrawer';
import {
  ClientBriefModal,
  type ClientBriefPrefill,
} from './components/ClientBriefModal';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PartnerPlusChat } from './components/PartnerPlusChat';
import type { PageRoute } from './data/siteData';
import { AboutPage } from './pages/AboutPage';
import { ConstructionPage } from './pages/ConstructionPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ModularPage } from './pages/ModularPage';
import { applyRouteSeo } from './utils/seo';

function normalizeRoute(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/modular-recruitment' ||
    cleaned === '/construction-recruitment' ||
    cleaned === '/about' ||
    cleaned === '/contact'
  ) {
    return cleaned;
  }
  return '/';
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizeRoute(window.location.pathname)
  );
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientPrefill, setClientPrefill] =
    useState<ClientBriefPrefill | null>(null);
  const [candidateDrawerOpen, setCandidateDrawerOpen] = useState(false);
  const [candidatePrefill, setCandidatePrefill] =
    useState<CandidateDrawerPrefill | null>(null);

  useEffect(() => {
    applyRouteSeo(currentRoute);
  }, [currentRoute]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: PageRoute) => {
    const normalized = normalizeRoute(route);
    if (window.location.pathname !== normalized) {
      window.history.pushState({}, '', normalized);
    }
    setCurrentRoute(normalized);
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  const openClientBrief = useCallback(
    (prefill: ClientBriefPrefill | null = null) => {
      setClientPrefill(prefill);
      setCandidateDrawerOpen(false);
      setClientModalOpen(true);
    },
    []
  );

  const openCandidateDrawer = useCallback(
    (prefill: CandidateDrawerPrefill | null = null) => {
      setCandidatePrefill(prefill);
      setClientModalOpen(false);
      setCandidateDrawerOpen(true);
    },
    []
  );

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#062B49] overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#062B49] focus:text-white focus:text-sm focus:font-medium rounded-lg"
      >
        Skip to main content
      </a>

      <Navbar
        currentRoute={currentRoute}
        onNavigate={navigate}
        onOpenClientBrief={() => openClientBrief(null)}
        onOpenCandidateDrawer={openCandidateDrawer}
      />

      <main id="main-content" className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
            onOpenCandidateDrawer={openCandidateDrawer}
          />
        )}
        {currentRoute === '/modular-recruitment' && (
          <ModularPage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
          />
        )}
        {currentRoute === '/construction-recruitment' && (
          <ConstructionPage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
          />
        )}
        {currentRoute === '/about' && (
          <AboutPage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
          />
        )}
        {currentRoute === '/contact' && (
          <ContactPage
            onOpenClientBrief={openClientBrief}
            onOpenCandidateDrawer={openCandidateDrawer}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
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
        prefill={candidatePrefill}
        onClose={() => setCandidateDrawerOpen(false)}
      />

      <PartnerPlusChat
        currentPage={currentRoute}
        onNavigate={navigate}
        onOpenClientBrief={openClientBrief}
        onOpenCandidateDrawer={openCandidateDrawer}
      />
    </div>
  );
}

export default App;
