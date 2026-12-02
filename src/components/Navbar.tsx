import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  ChevronDown,
  Factory,
  HardHat,
  Menu,
  Ruler,
  ShieldCheck,
  X,
} from 'lucide-react';
import {
  NAV_LINKS,
  SPECIALISM_TABS,
  type SpecialismId,
} from '../data/siteData';

interface NavbarProps {
  activeSection: string;
  onSelectSpecialism: (id: SpecialismId) => void;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

const VERTICAL_ICONS: Record<SpecialismId, typeof Building2> = {
  executive: Building2,
  dfma: Ruler,
  manufacturing: Factory,
  'site-delivery': HardHat,
};

export function Navbar({
  activeSection,
  onSelectSpecialism,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [specialismsMenuOpen, setSpecialismsMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!specialismsMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setSpecialismsMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpecialismsMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [specialismsMenuOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
    setSpecialismsMenuOpen(false);
  };

  const handleSelectVertical = (id: SpecialismId) => {
    onSelectSpecialism(id);
    setSpecialismsMenuOpen(false);
    setMobileOpen(false);
    const el = document.getElementById('specialisms');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          {/* Official Brand Logo — untouched, crisp, balanced whitespace */}
          <a
            href="#top"
            className="flex items-center shrink-0 py-1.5 pr-2 focus-visible:outline-2 focus-visible:outline-[#009DA5]"
            aria-label="Talent Partners — Get Ready: Get Set Home"
          >
            <img
              src="/images/talent-partners-logo.png"
              alt="Talent Partners — Get Ready: Get Set"
              width={1024}
              height={380}
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Center Architectural Navigation with Specialisms Mega-Dropdown */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              if (link.id === 'specialisms') {
                return (
                  <div
                    key={link.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setSpecialismsMenuOpen(true)}
                    onMouseLeave={() => setSpecialismsMenuOpen(false)}
                  >
                    <button
                      type="button"
                      aria-expanded={specialismsMenuOpen}
                      aria-haspopup="true"
                      onClick={() => setSpecialismsMenuOpen((prev) => !prev)}
                      className={`relative inline-flex items-center gap-1 px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer ${
                        isActive || specialismsMenuOpen
                          ? 'text-[#062B49] font-semibold'
                          : 'text-[#475569] hover:text-[#062B49]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform duration-150 ${
                          specialismsMenuOpen ? 'rotate-180 text-[#009DA5]' : ''
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#009DA5] transition-transform duration-200 origin-left ${
                          isActive || specialismsMenuOpen
                            ? 'scale-x-100'
                            : 'scale-x-0'
                        }`}
                      />
                    </button>

                    {/* Architectural Mega-Dropdown */}
                    {specialismsMenuOpen && (
                      <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px] z-50">
                        <div className="bg-white border border-[#E2E8F0] border-t-3 border-t-[#009DA5] shadow-xl rounded-[2px] overflow-hidden">
                          <div className="px-5 py-3 bg-[#F8F9FA] border-b border-[#E2E8F0] flex items-center justify-between">
                            <span className="eyebrow-label text-[#007A80]">
                              FULL-LIFECYCLE MODULAR PRACTICE VERTICALS
                            </span>
                            <span className="text-[11px] font-mono text-[#7A828A]">
                              CAT 1–5 MMC
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-px bg-[#E2E8F0]">
                            {SPECIALISM_TABS.map((tab) => {
                              const Icon = VERTICAL_ICONS[tab.id];
                              return (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => handleSelectVertical(tab.id)}
                                  className="group text-left bg-white hover:bg-[#F8F9FA] p-4 transition-colors cursor-pointer flex items-start gap-3"
                                >
                                  <div className="w-8 h-8 bg-[#F8F9FA] group-hover:bg-[#062B49] border border-[#E2E8F0] text-[#007A80] group-hover:text-[#38C6CE] flex items-center justify-center shrink-0 rounded-[2px] transition-colors">
                                    <Icon className="w-4 h-4" aria-hidden="true" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center justify-between gap-1">
                                      <p className="font-heading font-bold text-sm text-[#062B49] group-hover:text-[#007A80]">
                                        {tab.shortLabel}
                                      </p>
                                      <ArrowRight
                                        className="w-3.5 h-3.5 text-[#009DA5] opacity-0 group-hover:opacity-100 transition-opacity shrink-0"
                                        aria-hidden="true"
                                      />
                                    </div>
                                    <p className="text-xs text-[#475569] mt-0.5 line-clamp-2">
                                      {tab.roles.map((r) => r.title).slice(0, 3).join(', ')}
                                    </p>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#062B49] font-semibold'
                      : 'text-[#475569] hover:text-[#062B49]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-[#009DA5] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Dual Action Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCandidateDrawer}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-[#062B49] border-2 border-[#062B49] bg-white hover:bg-[#062B49] hover:text-white transition-colors rounded-[2px] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Join Talent Network</span>
            </button>
            <button
              type="button"
              onClick={onOpenClientBrief}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] border-2 border-[#009DA5] hover:border-[#007A80] transition-colors rounded-[2px] cursor-pointer"
            >
              <span>Submit a Brief</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-[2px] cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Architectural Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="lg:hidden border-t border-[#E2E8F0] bg-white px-4 py-5 space-y-4"
        >
          <nav aria-label="Mobile Navigation" className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={handleNavClick}
                className="flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-[#062B49] hover:bg-[#F8F9FA] border-l-2 border-transparent hover:border-[#009DA5]"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[#7A828A]">→</span>
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E2E8F0] grid sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenClientBrief();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] rounded-[2px] cursor-pointer"
            >
              <span>Submit a Brief</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCandidateDrawer();
              }}
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-3 text-sm font-semibold text-[#062B49] border-2 border-[#062B49] bg-white hover:bg-[#062B49] hover:text-white rounded-[2px] cursor-pointer"
            >
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>Join Talent Network</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
