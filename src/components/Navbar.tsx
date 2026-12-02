import { useState } from 'react';
import { Menu, X } from 'lucide-react';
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

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between h-18 gap-6">
          {/* Official Brand Logo */}
          <a
            href="#top"
            className="flex items-center shrink-0 py-1"
            aria-label="Talent Partners — Get Ready: Get Set"
          >
            <img
              src="/images/talent-partners-logo.png"
              alt="Talent Partners — Get Ready: Get Set"
              width={1024}
              height={380}
              className="h-9 sm:h-10 w-auto object-contain"
            />
          </a>

          {/* Center Quiet Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`relative py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#062B49]'
                      : 'text-[#475569] hover:text-[#062B49]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 right-0 h-[2px] bg-[#009DA5] transition-opacity duration-200 ${
                      isActive ? 'opacity-100' : 'opacity-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right: Quiet text link + 1 Primary button */}
          <div className="hidden md:flex items-center gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenCandidateDrawer}
              className="text-sm font-medium text-[#475569] hover:text-[#062B49] transition-colors cursor-pointer"
            >
              Join talent network
            </button>
            <button
              type="button"
              onClick={onOpenClientBrief}
              className="px-4 py-2.5 text-sm font-medium text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg transition-colors cursor-pointer"
            >
              Submit a brief
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center p-2 border border-[#E2E8F0] text-[#062B49] rounded-lg cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-[#E2E8F0] bg-white px-6 py-4 space-y-4"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-sm font-medium text-[#062B49]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenClientBrief();
              }}
              className="w-full py-2.5 text-sm font-medium text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg cursor-pointer"
            >
              Submit a brief
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCandidateDrawer();
              }}
              className="w-full py-2.5 text-sm font-medium text-[#062B49] border border-[#E2E8F0] rounded-lg cursor-pointer"
            >
              Join talent network
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
