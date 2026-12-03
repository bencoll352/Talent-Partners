import { useState } from 'react';
import { Mail, MapPin, Phone, X } from 'lucide-react';
import { NAV_LINKS, type PageRoute } from '../data/siteData';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function Footer({
  onNavigate,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-[#062B49] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Top Conversion Row */}
        <div className="pb-10 mb-10 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h2 className="font-heading text-xl sm:text-2xl font-bold text-white">
              Need an exclusive search partner across Modular or Construction?
            </h2>
            <p className="text-sm text-[#CBD5E1] mt-1">
              Partner-led Permanent executive headhunting and Temporary /
              Contract recruitment across the UK and Europe.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={onOpenClientBrief}
              className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
            >
              Submit a Brief
            </button>
            <button
              type="button"
              onClick={onOpenCandidateDrawer}
              className="text-sm font-medium text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
            >
              Join Talent Network
            </button>
          </div>
        </div>

        {/* Clean 3-Column Footer */}
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            {/* Scaled-up Footer Logo inside Clean White Container */}
            <div className="inline-block bg-white px-4 py-2.5 rounded-md">
              <img
                src="/images/talent-partners-logo.png"
                alt="Talent Partners — Get Ready: Get Set"
                width={1024}
                height={380}
                className="h-12 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Specialist headhunting and recruitment across our two core
              specialisms—Modular &amp; Offsite Construction and Construction
              &amp; Civil Engineering—for Permanent and Temporary staff.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white">Navigation</h3>
            <ul className="space-y-2 text-sm text-[#CBD5E1]">
              {NAV_LINKS.map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-semibold text-white">
              Executive Search Desk
            </h3>
            <ul className="space-y-2.5 text-sm text-[#CBD5E1]">
              <li className="flex items-center gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#38C6CE] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href="mailto:mandates@talentpartners-mmc.co.uk"
                  className="hover:text-white transition-colors whitespace-nowrap"
                >
                  mandates@talentpartners-mmc.co.uk
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#38C6CE] shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <a
                  href="tel:+442079460820"
                  className="hover:text-white transition-colors tabular-nums"
                >
                  +44 (0) 20 7946 0820
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-[#94A3B8]">
                <MapPin
                  className="w-4 h-4 text-[#38C6CE] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>14 Bishopsgate, London EC2N 4BQ · UK-wide coverage</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright & GDPR */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} Talent Partners Ltd. All rights
            reserved.
          </p>
          <button
            type="button"
            onClick={() => setPrivacyOpen(true)}
            className="text-[#CBD5E1] hover:text-white transition-colors cursor-pointer text-left"
          >
            GDPR &amp; confidentiality assurance
          </button>
        </div>
      </div>

      {/* GDPR / Confidentiality Modal */}
      {privacyOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gdpr-modal-title"
          onClick={() => setPrivacyOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white text-[#062B49] border border-[#E2E8F0] p-6 rounded-xl shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-3">
              <h3
                id="gdpr-modal-title"
                className="font-heading font-bold text-lg text-[#062B49]"
              >
                GDPR &amp; confidentiality assurance
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="p-1.5 border border-[#E2E8F0] hover:border-[#009DA5] rounded-lg cursor-pointer"
                aria-label="Close confidentiality notice"
              >
                <X className="w-4 h-4" strokeWidth={1.5} />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#475569] leading-relaxed">
              <p>
                <strong className="text-[#062B49]">Client briefs:</strong> All
                search specifications, exclusivity agreements, and replacement
                mandates are held under strict bilateral NDA.
              </p>
              <p>
                <strong className="text-[#062B49]">Candidate profiles:</strong>{' '}
                Under UK GDPR standards, senior profiles and CVs are held in
                partner-restricted repositories and are never shared with any
                employer without explicit approval for that named role.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
