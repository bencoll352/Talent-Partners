import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  SPECIALISM_TABS,
  type ConstructionSystemOption,
  type UrgencyOption,
} from '../data/siteData';

export interface ClientBriefPrefill {
  vertical?: string;
  roleTitle?: string;
  system?: ConstructionSystemOption;
  urgency?: UrgencyOption;
  seniority?: string;
  searchModel?: string;
}

interface ClientBriefModalProps {
  isOpen: boolean;
  prefill?: ClientBriefPrefill | null;
  onClose: () => void;
}

const SYSTEM_CHOICES: ConstructionSystemOption[] = [
  'Volumetric Steel',
  'CLT & Timber',
  'Panelised LGS',
  'MEP Pods',
];

const URGENCY_CHOICES: UrgencyOption[] = [
  'Project Mobilisation',
  'Factory Scale-Up',
  'Confidential Replacement',
];

export function ClientBriefModal({
  isOpen,
  prefill,
  onClose,
}: ClientBriefModalProps) {
  const [name, setName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [vertical, setVertical] = useState(SPECIALISM_TABS[0].label);
  const [system, setSystem] =
    useState<ConstructionSystemOption>('Volumetric Steel');
  const [urgency, setUrgency] = useState<UrgencyOption>('Project Mobilisation');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRef(null);
    setErrors({});
    if (prefill?.vertical) setVertical(prefill.vertical);
    if (prefill?.system) setSystem(prefill.system);
    if (prefill?.urgency) setUrgency(prefill.urgency);
    if (prefill?.roleTitle || prefill?.seniority || prefill?.searchModel) {
      const parts = [
        prefill.roleTitle ? `Target Role: ${prefill.roleTitle}` : null,
        prefill.seniority ? `Role Tier: ${prefill.seniority}` : null,
        prefill.searchModel ? `Search Model: ${prefill.searchModel}` : null,
      ].filter(Boolean);
      setSummary(parts.join(' | ') + '\n');
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!roleTitle.trim()) next.roleTitle = 'Please enter your role or title.';
    if (!organisation.trim())
      next.organisation = 'Please enter your organisation name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid work email address.';
    }
    if (!summary.trim() || summary.trim().length < 12) {
      next.summary =
        'Please outline the target role, location, or project scope.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = Math.floor(100 + Math.random() * 899);
    setSubmittedRef(`TP-2026-${code}`);
  };

  const handleResetAndClose = () => {
    setSubmittedRef(null);
    setName('');
    setRoleTitle('');
    setOrganisation('');
    setEmail('');
    setPhone('');
    setSummary('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#041D32]/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-brief-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-[#E2E8F0] shadow-2xl rounded-xl my-8 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#007A80]">
              Confidential client brief
            </p>
            <h2
              id="client-brief-title"
              className="font-heading font-semibold text-xl text-[#062B49] mt-0.5"
            >
              Submit a search brief
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-lg cursor-pointer"
            aria-label="Close search brief modal"
          >
            <X className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>

        {/* Body */}
        {submittedRef ? (
          <div className="p-6 sm:p-8 space-y-6">
            <div className="p-5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl flex items-start gap-4">
              <CheckCircle2
                className="w-5 h-5 text-[#009DA5] shrink-0 mt-0.5"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-medium text-[#007A80]">
                  Brief logged · 4-hour partner response
                </p>
                <h3 className="font-heading font-semibold text-lg text-[#062B49] mt-1">
                  Thank you, {name}. Your brief is confirmed.
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  A specialist partner will contact you directly to calibrate
                  your shortlist targets.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 bg-white border border-[#E2E8F0] p-5 rounded-xl text-sm">
              <div>
                <span className="text-xs text-[#64748B] block">Reference</span>
                <span className="font-medium text-[#062B49] tabular-nums">
                  {submittedRef}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">
                  Organisation
                </span>
                <span className="font-medium text-[#062B49]">
                  {organisation}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">
                  Practice area
                </span>
                <span className="font-medium text-[#062B49]">{vertical}</span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">
                  System &amp; urgency
                </span>
                <span className="font-medium text-[#062B49]">
                  {system} ({urgency})
                </span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleResetAndClose}
                className="px-5 py-2.5 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-medium rounded-lg cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-name"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Full name *
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alistair Vance"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.name && (
                  <p className="text-xs text-red-700 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-role"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Your role or title *
                </label>
                <input
                  id="brief-role"
                  type="text"
                  value={roleTitle}
                  onChange={(e) => setRoleTitle(e.target.value)}
                  placeholder="Operations Director"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.roleTitle && (
                  <p className="text-xs text-red-700 mt-1">{errors.roleTitle}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-org"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Organisation *
                </label>
                <input
                  id="brief-org"
                  type="text"
                  value={organisation}
                  onChange={(e) => setOrganisation(e.target.value)}
                  placeholder="Apex Volumetric Systems"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.organisation && (
                  <p className="text-xs text-red-700 mt-1">
                    {errors.organisation}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="brief-email"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Work email *
                </label>
                <input
                  id="brief-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.co.uk"
                  className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.email && (
                  <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label
                  htmlFor="brief-vertical"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Practice area
                </label>
                <select
                  id="brief-vertical"
                  value={vertical}
                  onChange={(e) => setVertical(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {SPECIALISM_TABS.map((t) => (
                    <option key={t.id} value={t.label}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-system"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Modular system
                </label>
                <select
                  id="brief-system"
                  value={system}
                  onChange={(e) =>
                    setSystem(e.target.value as ConstructionSystemOption)
                  }
                  className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {SYSTEM_CHOICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-urgency"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Context
                </label>
                <select
                  id="brief-urgency"
                  value={urgency}
                  onChange={(e) => setUrgency(e.target.value as UrgencyOption)}
                  className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {URGENCY_CHOICES.map((u) => (
                    <option key={u} value={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-phone"
                className="block text-xs font-medium text-[#062B49] mb-1.5"
              >
                Direct telephone (optional)
              </label>
              <input
                id="brief-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+44 7700 900000"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              />
            </div>

            <div>
              <label
                htmlFor="brief-summary"
                className="block text-xs font-medium text-[#062B49] mb-1.5"
              >
                Role scope &amp; requirements *
              </label>
              <textarea
                id="brief-summary"
                rows={3}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="Outline target role, permanent or interim, site or factory location, and any clearance or certification needs"
                className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
              />
              {errors.summary && (
                <p className="text-xs text-red-700 mt-1">{errors.summary}</p>
              )}
            </div>

            <label className="flex items-start gap-3 p-3.5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-lg cursor-pointer">
              <input
                type="checkbox"
                checked={ndaRequired}
                onChange={(e) => setNdaRequired(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#009DA5]"
              />
              <span className="text-xs text-[#475569] leading-relaxed">
                Keep company identity confidential prior to bilateral NDA
              </span>
            </label>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#E2E8F0]">
              <span className="text-xs text-[#64748B]">
                Direct partner response within 4 business hours
              </span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-[#475569] hover:text-[#062B49] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-medium rounded-lg transition-colors cursor-pointer"
                >
                  Submit search brief
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
