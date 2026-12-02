import { useState } from 'react';
import { Lock, Mail, MapPin, Phone, ShieldCheck, X } from 'lucide-react';
import { SPECIALISM_TABS, type SpecialismId } from '../data/siteData';

interface FooterProps {
  onSelectSpecialism: (id: SpecialismId) => void;
  onOpenClientBrief: () => void;
  onOpenCandidateDrawer: () => void;
}

export function Footer({
  onSelectSpecialism,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: FooterProps) {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-blueprint-dark text-white border-t-4 border-[#009DA5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            {/* Crisp white architectural plate preserves exact dark-navy wordmark & tagline */}
            <div className="inline-block bg-white px-4 py-2.5 rounded-[2px] border border-[#E2E8F0]">
              <img
                src="/images/talent-partners-logo.png"
                alt="Talent Partners — Get Ready: Get Set"
                width={1024}
                height={380}
                className="h-10 w-auto object-contain"
              />
            </div>

            <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-sm">
              Specialist executive search and technical headhunting dedicated
              exclusively to Modular Building, Volumetric Offsite Construction,
              and Modern Methods of Construction (MMC).
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-2 bg-[#041D32] border border-white/15 rounded-[2px] text-xs text-[#E2E8F0]">
              <ShieldCheck
                className="w-4 h-4 text-[#38C6CE] shrink-0"
                aria-hidden="true"
              />
              <span>UK GDPR &amp; Strict Non-Disclosure Protocol</span>
            </div>
          </div>

          {/* Sector Specialisms */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow-label text-[#38C6CE]">Sector Verticals</h3>
            <ul className="space-y-2.5 text-sm">
              {SPECIALISM_TABS.map((tab) => (
                <li key={tab.id}>
                  <a
                    href="#specialisms"
                    onClick={() => onSelectSpecialism(tab.id)}
                    className="text-[#CBD5E1] hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {tab.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Mandates */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="eyebrow-label text-[#38C6CE]">Search Tools</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="#why-modular"
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Why Modular
                </a>
              </li>
              <li>
                <a
                  href="#methodology"
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Search Methodology
                </a>
              </li>
              <li>
                <a
                  href="#leadership-talent"
                  className="text-[#CBD5E1] hover:text-white transition-colors"
                >
                  Scope Estimator
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenClientBrief}
                  className="text-[#38C6CE] hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  Submit a Brief →
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenCandidateDrawer}
                  className="text-[#CBD5E1] hover:text-white transition-colors cursor-pointer"
                >
                  Join Talent Network →
                </button>
              </li>
            </ul>
          </div>

          {/* Direct Executive Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="eyebrow-label text-[#38C6CE]">
              Executive Search Desk
            </h3>
            <ul className="space-y-3 text-sm text-[#CBD5E1]">
              <li className="flex items-start gap-2.5">
                <Mail
                  className="w-4 h-4 text-[#38C6CE] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a
                  href="mailto:mandates@talentpartners-mmc.co.uk"
                  className="hover:text-white whitespace-nowrap text-[13px] sm:text-sm"
                >
                  mandates@talentpartners-mmc.co.uk
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone
                  className="w-4 h-4 text-[#38C6CE] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <a href="tel:+442079460820" className="hover:text-white">
                  +44 (0) 20 7946 0820
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-[#38C6CE] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  14 Bishopsgate, London EC2N 4BQ
                  <br />
                  <span className="text-xs text-[#94A3B8]">
                    Supporting UK, Europe &amp; North America
                  </span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & GDPR Strip */}
        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#CBD5E1]">
          <p>
            © {new Date().getFullYear()} Talent Partners Ltd. All rights
            reserved. Registered in England &amp; Wales.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="inline-flex items-center gap-1.5 text-[#38C6CE] hover:text-white cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              <span>GDPR &amp; Confidentiality Assurance</span>
            </button>
            <span className="font-mono text-[#94A3B8]">
              GET READY : GET SET
            </span>
          </div>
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
            className="w-full max-w-lg bg-white text-[#062B49] border-t-4 border-[#009DA5] p-6 rounded-[2px] shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-3">
              <div>
                <span className="eyebrow-label text-[#007A80] block mb-1">
                  Compliance &amp; Discretion
                </span>
                <h3
                  id="gdpr-modal-title"
                  className="font-heading font-bold text-xl text-[#062B49]"
                >
                  GDPR &amp; Confidentiality Assurance
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="p-1.5 border border-[#E2E8F0] hover:border-[#009DA5] rounded-[2px] cursor-pointer"
                aria-label="Close confidentiality notice"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-sm text-[#334155] leading-relaxed">
              <p>
                <strong>Client Brief Confidentiality:</strong> All search
                specifications, factory capacity disclosures, and replacement
                mandates are held under strict bilateral NDA. Target market
                outreach never discloses client identity prior to vetted
                candidate sign-off.
              </p>
              <p>
                <strong>Candidate Data Sovereignty:</strong> Under UK GDPR and
                EU Data Protection standards, senior executive profiles and CVs
                are stored in encrypted, partner-restricted repositories and are
                never forwarded to any employer without explicit written consent
                for that named role.
              </p>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 bg-[#062B49] hover:bg-[#041D32] text-white text-xs font-semibold uppercase tracking-[0.1em] rounded-[2px] cursor-pointer"
              >
                Close Assurance
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
