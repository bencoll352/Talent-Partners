import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { CheckCircle2, FileText, Upload, X } from 'lucide-react';
import {
  PRACTICE_VERTICAL_OPTIONS,
  type SectorOption,
} from '../data/siteData';

export interface CandidateDrawerPrefill {
  fullName?: string;
  specialism?: string;
  engagementPreference?: string;
  email?: string;
  linkedinUrl?: string;
}

interface CandidateDrawerProps {
  isOpen: boolean;
  prefill?: CandidateDrawerPrefill | null;
  onClose: () => void;
}

const SECTOR_TAGS: SectorOption[] = [
  'Modular & Volumetric Offsite',
  'Main Contracting (Commercial / Residential)',
  'Civil Engineering & Infrastructure',
  'MEP & Building Services',
];

const POSTURES = [
  'Passively open (confidential mandates only)',
  'Open to permanent or temporary / contract moves',
  'Actively looking for next leadership or technical role',
];

const ENGAGEMENT_PREFERENCES = [
  'Permanent',
  'Temporary / Contract',
  'Open to Permanent & Temporary',
];

export function CandidateDrawer({
  isOpen,
  prefill,
  onClose,
}: CandidateDrawerProps) {
  const [fullName, setFullName] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [specialism, setSpecialism] = useState(PRACTICE_VERTICAL_OPTIONS[0]);
  const [engagementPreference, setEngagementPreference] = useState(
    ENGAGEMENT_PREFERENCES[0]
  );
  const [selectedSectors, setSelectedSectors] = useState<SectorOption[]>([
    'Modular & Volumetric Offsite',
  ]);
  const [posture, setPosture] = useState(POSTURES[0]);
  const [cvFileName, setCvFileName] = useState<string | null>(null);
  const [cvFileSize, setCvFileSize] = useState<string | null>(null);
  const [gdprConsent, setGdprConsent] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [profileRef, setProfileRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setProfileRef(null);
    setErrors({});
    if (prefill?.fullName) setFullName(prefill.fullName);
    if (prefill?.email) setEmail(prefill.email);
    if (prefill?.linkedinUrl) setLinkedinUrl(prefill.linkedinUrl);
    if (
      prefill?.specialism &&
      PRACTICE_VERTICAL_OPTIONS.includes(prefill.specialism)
    ) {
      setSpecialism(prefill.specialism);
    }
    if (
      prefill?.engagementPreference &&
      ENGAGEMENT_PREFERENCES.includes(prefill.engagementPreference)
    ) {
      setEngagementPreference(prefill.engagementPreference);
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, prefill, onClose]);

  if (!isOpen) return null;

  const toggleSector = (sec: SectorOption) => {
    setSelectedSectors((prev) =>
      prev.includes(sec) ? prev.filter((item) => item !== sec) : [...prev, sec]
    );
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCvFileName(file.name);
    const kb = Math.max(1, Math.round(file.size / 1024));
    setCvFileSize(`${kb} KB`);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!fullName.trim()) next.fullName = 'Please enter your full name.';
    if (!currentRole.trim())
      next.currentRole = 'Please enter your current role title.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid email address.';
    }
    if (selectedSectors.length === 0) {
      next.sectors = 'Select at least one construction or offsite sector.';
    }
    if (!gdprConsent) {
      next.gdprConsent =
        'Please confirm confidential storage consent under our zero-forwarding guarantee.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = Math.floor(1000 + Math.random() * 8999);
    setProfileRef(`TP-NET-${code}`);
  };

  const handleCloseDone = () => {
    setProfileRef(null);
    setFullName('');
    setCurrentRole('');
    setEmail('');
    setLinkedinUrl('');
    setCvFileName(null);
    setCvFileSize(null);
    setGdprConsent(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#041D32]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="candidate-drawer-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full overflow-y-auto border-l border-[#E2E8F0] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Header */}
          <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4 sticky top-0 bg-white z-10">
            <div>
              <p className="text-xs font-semibold text-[#007A80]">
                Confidential talent network
              </p>
              <h2
                id="candidate-drawer-title"
                className="font-heading font-bold text-xl text-[#062B49] mt-0.5"
              >
                Join Talent Network
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-lg cursor-pointer"
              aria-label="Close registration drawer"
            >
              <X className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>

          {profileRef ? (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl flex items-start gap-4">
                <CheckCircle2
                  className="w-5 h-5 text-[#009DA5] shrink-0 mt-0.5"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-semibold text-[#007A80]">
                    Profile locked
                  </p>
                  <h3 className="font-heading font-bold text-lg text-[#062B49] mt-1">
                    Registered, {fullName}.
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    Your details are stored privately and will never be shared
                    with any employer without your explicit consent.
                  </p>
                </div>
              </div>

              <div className="p-5 border border-[#E2E8F0] rounded-xl space-y-3 text-sm">
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs text-[#64748B]">Profile ID</span>
                  <span className="font-semibold text-[#062B49] tabular-nums">
                    {profileRef}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs text-[#64748B]">Vertical</span>
                  <span className="font-semibold text-[#062B49]">
                    {specialism}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-xs text-[#64748B]">Engagement</span>
                  <span className="font-semibold text-[#062B49]">
                    {engagementPreference}
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span className="text-xs text-[#64748B]">Sectors</span>
                  <span className="font-semibold text-[#062B49] text-right">
                    {selectedSectors.join(', ')}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDone}
                className="w-full py-2.5 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-7 space-y-5"
            >
              <p className="text-xs text-[#475569] p-3.5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg leading-relaxed">
                Zero-forwarding guarantee: your CV and details are never
                submitted to any employer without prior discussion and approval.
              </p>

              <div>
                <label
                  htmlFor="cand-name"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Full name *
                </label>
                <input
                  id="cand-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Sarah Mercer"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cand-role"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Current role or title *
                </label>
                <input
                  id="cand-role"
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="Commercial Director, Senior QS, Contracts Manager, or Plant Director"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.currentRole && (
                  <p className="text-xs text-red-700 mt-1">
                    {errors.currentRole}
                  </p>
                )}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cand-email"
                    className="block text-xs font-medium text-[#062B49] mb-1.5"
                  >
                    Private email *
                  </label>
                  <input
                    id="cand-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cand-linkedin"
                    className="block text-xs font-medium text-[#062B49] mb-1.5"
                  >
                    LinkedIn URL
                  </label>
                  <input
                    id="cand-linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cand-specialism"
                    className="block text-xs font-medium text-[#062B49] mb-1.5"
                  >
                    Primary specialism
                  </label>
                  <select
                    id="cand-specialism"
                    value={specialism}
                    onChange={(e) => setSpecialism(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                  >
                    {PRACTICE_VERTICAL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="cand-engagement"
                    className="block text-xs font-medium text-[#062B49] mb-1.5"
                  >
                    Engagement preference
                  </label>
                  <select
                    id="cand-engagement"
                    value={engagementPreference}
                    onChange={(e) => setEngagementPreference(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                  >
                    {ENGAGEMENT_PREFERENCES.map((pref) => (
                      <option key={pref} value={pref}>
                        {pref}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#062B49] mb-2">
                  Sector experience *
                </span>
                <div className="grid sm:grid-cols-2 gap-2">
                  {SECTOR_TAGS.map((sec) => {
                    const active = selectedSectors.includes(sec);
                    return (
                      <button
                        key={sec}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleSector(sec)}
                        className={`px-3 py-2 text-xs font-medium border rounded-lg text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#062B49] border-[#062B49] text-white'
                            : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                        }`}
                      >
                        {sec}
                      </button>
                    );
                  })}
                </div>
                {errors.sectors && (
                  <p className="text-xs text-red-700 mt-1">{errors.sectors}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cand-posture"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Availability
                </label>
                <select
                  id="cand-posture"
                  value={posture}
                  onChange={(e) => setPosture(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {POSTURES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* CV Upload */}
              <div>
                <span className="block text-xs font-medium text-[#062B49] mb-1.5">
                  CV (PDF or Word — optional)
                </span>
                <label className="flex items-center justify-between gap-3 px-4 py-3 border border-dashed border-[#CBD5E1] hover:border-[#009DA5] bg-[#F8F9FA] rounded-lg cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {cvFileName ? (
                      <FileText
                        className="w-4 h-4 text-[#009DA5] shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    ) : (
                      <Upload
                        className="w-4 h-4 text-[#062B49] shrink-0"
                        strokeWidth={1.5}
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-xs font-medium text-[#062B49] truncate">
                      {cvFileName
                        ? `${cvFileName} (${cvFileSize})`
                        : 'Select PDF or Word file'}
                    </span>
                  </div>
                  <span className="text-xs font-medium text-[#007A80] shrink-0">
                    {cvFileName ? 'Replace' : 'Browse'}
                  </span>
                  <input
                    type="file"
                    accept=".pdf,.doc,.docx"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>
              </div>

              <div>
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={gdprConsent}
                    onChange={(e) => setGdprConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 accent-[#009DA5]"
                  />
                  <span className="text-xs text-[#475569] leading-relaxed">
                    I consent to Talent Partners holding my details securely
                    under UK GDPR for confidential executive &amp; technical
                    mandates *
                  </span>
                </label>
                {errors.gdprConsent && (
                  <p className="text-xs text-red-700 mt-1">
                    {errors.gdprConsent}
                  </p>
                )}
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#062B49] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Lock Confidential Profile
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
