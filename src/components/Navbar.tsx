import { useState } from 'react';
import { Menu, X, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { NAV_LINKS } from '../data/siteData';

interface NavbarProps {
  activeSection: string;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function Navbar({
  activeSection,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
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

          {/* Center Architectural Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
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
