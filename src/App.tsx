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
import { InsightDetailPage } from './pages/InsightDetailPage';
import { InsightsPage } from './pages/InsightsPage';
import { ModularPage } from './pages/ModularPage';
import { applyRouteSeo } from './utils/seo';

interface ParsedLocation {
  route: PageRoute;
  insightSlug: string | null;
  normalizedPath: string;
}

function parseLocationPath(pathname: string): ParsedLocation {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (cleaned.startsWith('/insights/')) {
    const slug = cleaned.slice('/insights/'.length).trim();
    if (slug) {
      return {
        route: '/insights',
        insightSlug: slug,
        normalizedPath: `/insights/${slug}`,
      };
    }
  }
  if (cleaned === '/insights') {
    return { route: '/insights', insightSlug: null, normalizedPath: '/insights' };
  }
  if (
    cleaned === '/modular-recruitment' ||
    cleaned === '/construction-recruitment' ||
    cleaned === '/about' ||
    cleaned === '/contact'
  ) {
    return { route: cleaned, insightSlug: null, normalizedPath: cleaned };
  }
  return { route: '/', insightSlug: null, normalizedPath: '/' };
}

export function App() {
  const [locationState, setLocationState] = useState<ParsedLocation>(() =>
    parseLocationPath(window.location.pathname)
  );
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientPrefill, setClientPrefill] =
    useState<ClientBriefPrefill | null>(null);
  const [candidateDrawerOpen, setCandidateDrawerOpen] = useState(false);
  const [candidatePrefill, setCandidatePrefill] =
    useState<CandidateDrawerPrefill | null>(null);

  useEffect(() => {
    applyRouteSeo(locationState.route, locationState.insightSlug);
  }, [locationState.route, locationState.insightSlug]);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState(parseLocationPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigatePath = useCallback((path: string) => {
    const parsed = parseLocationPath(path);
    if (window.location.pathname !== parsed.normalizedPath) {
      window.history.pushState({}, '', parsed.normalizedPath);
    }
    setLocationState(parsed);
    window.scrollTo({ top: 0, left: 0 });
  }, []);

  const navigate = useCallback(
    (route: PageRoute) => {
      navigatePath(route);
    },
    [navigatePath]
  );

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

  const { route: currentRoute, insightSlug } = locationState;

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
        onOpenCandidateDrawer={() => openCandidateDrawer()}
      />

      <main id="main-content" className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
            onOpenCandidateDrawer={() => openCandidateDrawer()}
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
        {currentRoute === '/insights' &&
          (insightSlug ? (
            <InsightDetailPage
              slug={insightSlug}
              onNavigate={navigate}
              onNavigatePath={navigatePath}
              onOpenClientBrief={openClientBrief}
            />
          ) : (
            <InsightsPage onNavigatePath={navigatePath} />
          ))}
        {currentRoute === '/about' && (
          <AboutPage
            onNavigate={navigate}
            onOpenClientBrief={openClientBrief}
          />
        )}
        {currentRoute === '/contact' && (
          <ContactPage
            onOpenClientBrief={openClientBrief}
            onOpenCandidateDrawer={() => openCandidateDrawer()}
          />
        )}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenClientBrief={() => openClientBrief(null)}
        onOpenCandidateDrawer={() => openCandidateDrawer()}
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
