import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, type PageRoute } from '../data/siteData';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function Navbar({
  currentRoute,
  onNavigate,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18 lg:h-22 gap-4">
          {/* Official Brand Logo */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center shrink-0 py-1"
            aria-label="Talent Partners — Get Ready: Get Set"
          >
            <img
              src="/images/talent-partners-logo.png"
              alt="Talent Partners — Get Ready: Get Set"
              width={1024}
              height={380}
              className="h-10 sm:h-14 xl:h-16 w-auto object-contain"
            />
          </a>

          {/* Center 6-Page Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-4 2xl:gap-6"
          >
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-2 text-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-[#062B49] font-semibold'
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

          {/* Right Action Buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCandidateDrawer}
              className="px-3.5 py-2.5 text-sm font-medium text-[#062B49] border border-[#CBD5E1] hover:border-[#062B49] rounded-lg whitespace-nowrap transition-colors cursor-pointer"
            >
              Join Talent Network
            </button>
            <button
              type="button"
              onClick={onOpenClientBrief}
              className="px-4 py-2.5 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg whitespace-nowrap transition-colors cursor-pointer"
            >
              Submit a Brief
            </button>
          </div>

          {/* Mobile / Compact Laptop Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 border border-[#E2E8F0] text-[#062B49] rounded-lg cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            aria-label={
              mobileOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
          >
            {mobileOpen ? (
              <X className="w-5 h-5" strokeWidth={1.5} />
            ) : (
              <Menu className="w-5 h-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile / Compact Laptop Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-panel"
          className="xl:hidden border-t border-[#E2E8F0] bg-white px-4 sm:px-6 py-4 space-y-4"
        >
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = currentRoute === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, link.path)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center min-h-[44px] py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-[#007A80] font-semibold'
                      : 'text-[#062B49] hover:text-[#007A80]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenClientBrief();
              }}
              className="flex-1 min-h-[44px] py-2.5 px-4 text-sm font-semibold text-white bg-[#009DA5] hover:bg-[#007A80] rounded-lg cursor-pointer"
            >
              Submit a Brief
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCandidateDrawer();
              }}
              className="flex-1 min-h-[44px] py-2.5 px-4 text-sm font-medium text-[#062B49] border border-[#CBD5E1] rounded-lg cursor-pointer"
            >
              Join Talent Network
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
