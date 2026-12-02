import { useEffect, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import {
  CheckCircle2,
  FileText,
  Lock,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  SPECIALISM_TABS,
  type ConstructionSystemOption,
} from '../data/siteData';

interface CandidateDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const SYSTEM_TAGS: ConstructionSystemOption[] = [
  'Volumetric Steel',
  'CLT & Timber',
  'Panelised LGS',
  'MEP Pods',
];

const POSTURES = [
  'Passively Open (Confidential C-Suite / Director Only)',
  'Selective Mandate Review (3–6 Month Horizon)',
  'Actively Exploring Next Leadership Challenge',
];

export function CandidateDrawer({ isOpen, onClose }: CandidateDrawerProps) {
  const [fullName, setFullName] = useState('');
  const [currentRole, setCurrentRole] = useState('');
  const [email, setEmail] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [specialism, setSpecialism] = useState(SPECIALISM_TABS[0].label);
  const [selectedSystems, setSelectedSystems] = useState<
    ConstructionSystemOption[]
  >(['Volumetric Steel']);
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleSystem = (sys: ConstructionSystemOption) => {
    setSelectedSystems((prev) =>
      prev.includes(sys) ? prev.filter((item) => item !== sys) : [...prev, sys]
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
      next.email = 'Please provide a valid personal or executive email.';
    }
    if (selectedSystems.length === 0) {
      next.systems = 'Select at least one offsite or MMC construction system.';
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
        className="w-full max-w-xl bg-white h-full overflow-y-auto border-l-4 border-[#009DA5] shadow-2xl flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Drawer Header */}
          <div className="px-6 py-5 bg-[#062B49] text-white flex items-start justify-between gap-4 sticky top-0 z-10">
            <div>
              <div className="flex items-center gap-2 text-[#38C6CE] mb-1">
                <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="eyebrow-label">
                  CONFIDENTIAL TALENT NETWORK
                </span>
              </div>
              <h2
                id="candidate-drawer-title"
                className="font-heading font-extrabold text-xl text-white"
              >
                Register Confidentially for Passive Opportunities
              </h2>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 border border-white/20 text-white hover:border-[#009DA5] rounded-[2px] cursor-pointer"
              aria-label="Close Confidential Talent Registration drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {profileRef ? (
            <div className="p-6 sm:p-8 space-y-6">
              <div className="p-5 bg-[#F8F9FA] border-l-4 border-[#009DA5] rounded-r-[2px] flex items-start gap-4">
                <CheckCircle2
                  className="w-6 h-6 text-[#009DA5] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="eyebrow-label text-[#007A80] mb-1">
                    Confidential Profile Locked
                  </p>
                  <h3 className="font-heading font-bold text-xl text-[#062B49]">
                    Welcome to the Talent Partners Network, {fullName}.
                  </h3>
                  <p className="text-sm text-[#475569] mt-1">
                    Your details are stored in our partner-only encrypted
                    directory. We will contact you privately only when an
                    aligned off-market mandate matches your criteria.
                  </p>
                </div>
              </div>

              <div className="p-5 border border-[#E2E8F0] rounded-[2px] space-y-3 text-sm">
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-[#7A828A] font-mono text-xs">
                    PROFILE ID
                  </span>
                  <span className="font-mono font-bold text-[#062B49]">
                    {profileRef}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-[#7A828A] font-mono text-xs">
                    PRIMARY VERTICAL
                  </span>
                  <span className="font-semibold text-[#062B49]">
                    {specialism}
                  </span>
                </div>
                <div className="flex justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                  <span className="text-[#7A828A] font-mono text-xs">
                    SYSTEM EXPERTISE
                  </span>
                  <span className="font-semibold text-[#062B49] text-right">
                    {selectedSystems.join(', ')}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-[#007A80] font-semibold pt-1">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>
                    Zero-Forwarding Guarantee: Profile never shared without your
                    explicit written sign-off.
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseDone}
                className="w-full py-3 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-semibold rounded-[2px] cursor-pointer"
              >
                Close Drawer
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-7 space-y-5"
            >
              <div className="p-3.5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-[2px] flex items-start gap-2.5 text-xs text-[#334155]">
                <ShieldCheck
                  className="w-4 h-4 text-[#007A80] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong>Zero-Forwarding Guarantee:</strong> Your CV and
                  identity remain strictly confidential and are never submitted
                  to any employer without prior discussion and approval.
                </span>
              </div>

              <div>
                <label
                  htmlFor="cand-name"
                  className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                >
                  Full Name *
                </label>
                <input
                  id="cand-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Sarah Mercer"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                />
                {errors.fullName && (
                  <p className="text-xs text-red-700 mt-1">{errors.fullName}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cand-role"
                  className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                >
                  Current Role / Title *
                </label>
                <input
                  id="cand-role"
                  type="text"
                  value={currentRole}
                  onChange={(e) => setCurrentRole(e.target.value)}
                  placeholder="e.g. Modular Site Manager, PM, Design Manager, QS, or Plant Director"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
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
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                  >
                    Private Email *
                  </label>
                  <input
                    id="cand-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cand-linkedin"
                    className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                  >
                    LinkedIn URL
                  </label>
                  <input
                    id="cand-linkedin"
                    type="url"
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/..."
                    className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="cand-specialism"
                  className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                >
                  Primary Specialism
                </label>
                <select
                  id="cand-specialism"
                  value={specialism}
                  onChange={(e) => setSpecialism(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                >
                  {SPECIALISM_TABS.map((t) => (
                    <option key={t.id} value={t.label}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-2">
                  Offsite System Experience *
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {SYSTEM_TAGS.map((sys) => {
                    const active = selectedSystems.includes(sys);
                    return (
                      <button
                        key={sys}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleSystem(sys)}
                        className={`px-3 py-2 text-xs font-semibold border rounded-[2px] text-left transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#062B49] border-[#062B49] text-white'
                            : 'bg-white border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5]'
                        }`}
                      >
                        {sys}
                      </button>
                    );
                  })}
                </div>
                {errors.systems && (
                  <p className="text-xs text-red-700 mt-1">{errors.systems}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cand-posture"
                  className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5"
                >
                  Career Move Posture
                </label>
                <select
                  id="cand-posture"
                  value={posture}
                  onChange={(e) => setPosture(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-[2px]"
                >
                  {POSTURES.map((p) => (
                    <option key={p} value={p}>
                      {p}
                    </option>
                  ))}
                </select>
              </div>

              {/* CV Upload Input */}
              <div>
                <span className="block text-xs font-bold uppercase tracking-[0.1em] text-[#062B49] mb-1.5">
                  Executive CV / Dossier (PDF or DOCX — Optional)
                </span>
                <label className="flex items-center justify-between gap-3 px-4 py-3 border border-dashed border-[#7A828A] hover:border-[#009DA5] bg-[#F8F9FA] rounded-[2px] cursor-pointer">
                  <div className="flex items-center gap-2.5 min-w-0">
                    {cvFileName ? (
                      <FileText
                        className="w-4 h-4 text-[#009DA5] shrink-0"
                        aria-hidden="true"
                      />
                    ) : (
                      <Upload
                        className="w-4 h-4 text-[#062B49] shrink-0"
                        aria-hidden="true"
                      />
                    )}
                    <span className="text-xs font-medium text-[#062B49] truncate">
                      {cvFileName
                        ? `${cvFileName} (${cvFileSize})`
                        : 'Select PDF or Word CV file'}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#007A80] shrink-0">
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
                  <span className="text-xs text-[#334155] leading-relaxed">
                    I consent to Talent Partners securely holding my details
                    under UK GDPR for discreet executive search mandates. *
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
                  className="px-4 py-2.5 text-sm font-semibold text-[#475569] hover:text-[#062B49] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-semibold rounded-[2px] transition-colors cursor-pointer"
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
