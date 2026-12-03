import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  CONSTRUCTION_VERTICAL_OPTIONS,
  MODULAR_VERTICAL_OPTIONS,
  type PlacementTypeOption,
  type SectorOption,
  type UrgencyOption,
} from '../data/siteData';

export interface ClientBriefPrefill {
  enquiryType?: string;
  vertical?: string;
  roleTitle?: string;
  sector?: SectorOption;
  placementType?: PlacementTypeOption;
  urgency?: UrgencyOption;
  seniority?: string;
  searchModel?: string;
  name?: string;
  organisation?: string;
  email?: string;
  summaryNote?: string;
}

interface ClientBriefModalProps {
  isOpen: boolean;
  prefill?: ClientBriefPrefill | null;
  onClose: () => void;
}

const SECTOR_CHOICES: SectorOption[] = [
  'Modular & Volumetric Offsite',
  'Main Contracting (Commercial / Residential)',
  'Civil Engineering & Infrastructure',
  'MEP & Building Services',
];

const PLACEMENT_CHOICES: PlacementTypeOption[] = [
  'Permanent',
  'Temporary / Contract',
  'Permanent & Temporary',
];

const URGENCY_CHOICES: UrgencyOption[] = [
  'Project Mobilisation',
  'Factory & Regional Scale-Up',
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
  const [enquiryLabel, setEnquiryLabel] = useState('Confidential client brief');
  const [sector, setSector] = useState<SectorOption>(
    'Modular & Volumetric Offsite'
  );
  const [vertical, setVertical] = useState(MODULAR_VERTICAL_OPTIONS[0]);
  const [placementType, setPlacementType] =
    useState<PlacementTypeOption>('Permanent');
  const [urgency, setUrgency] = useState<UrgencyOption>('Project Mobilisation');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const availableVerticals =
    sector === 'Modular & Volumetric Offsite'
      ? MODULAR_VERTICAL_OPTIONS
      : CONSTRUCTION_VERTICAL_OPTIONS;

  useEffect(() => {
    if (!isOpen) return;
    setSubmittedRef(null);
    setErrors({});
    setEnquiryLabel(prefill?.enquiryType ?? 'Confidential client brief');
    const nextSector = prefill?.sector ?? 'Modular & Volumetric Offsite';
    if (prefill?.sector) setSector(prefill.sector);
    const listForSector =
      nextSector === 'Modular & Volumetric Offsite'
        ? MODULAR_VERTICAL_OPTIONS
        : CONSTRUCTION_VERTICAL_OPTIONS;
    if (prefill?.vertical && listForSector.includes(prefill.vertical)) {
      setVertical(prefill.vertical);
    } else if (prefill?.vertical) {
      setVertical(prefill.vertical);
    } else {
      setVertical(listForSector[0]);
    }
    if (prefill?.name) setName(prefill.name);
    if (prefill?.organisation) setOrganisation(prefill.organisation);
    if (prefill?.email) setEmail(prefill.email);
    if (prefill?.placementType) setPlacementType(prefill.placementType);
    if (prefill?.urgency) setUrgency(prefill.urgency);

    if (
      prefill?.enquiryType ||
      prefill?.roleTitle ||
      prefill?.seniority ||
      prefill?.searchModel ||
      prefill?.placementType ||
      prefill?.summaryNote
    ) {
      const parts = [
        prefill.enquiryType ? `Enquiry Type: ${prefill.enquiryType}` : null,
        prefill.roleTitle ? `Target Role: ${prefill.roleTitle}` : null,
        prefill.placementType ? `Placement Type: ${prefill.placementType}` : null,
        prefill.seniority ? `Role Tier: ${prefill.seniority}` : null,
        prefill.searchModel ? `Search Model: ${prefill.searchModel}` : null,
        prefill.summaryNote ? prefill.summaryNote : null,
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
        'Please outline the target role, sub-sector, or search scope.';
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
    setSummary('');
    setErrors({});
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#041D32]/75 backdrop-blur-xs overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="client-brief-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl max-h-[90dvh] overflow-y-auto bg-white border border-[#E2E8F0] shadow-2xl rounded-xl my-4 sm:my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 bg-white px-5 sm:px-6 py-4 sm:py-5 border-b border-[#E2E8F0] flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-[#007A80]">
              {enquiryLabel}
            </p>
            <h2
              id="client-brief-title"
              className="font-heading font-bold text-xl text-[#062B49] mt-0.5"
            >
              {prefill?.enquiryType?.toLowerCase().includes('exclusivity')
                ? 'Check Sector Exclusivity & Availability'
                : 'Submit a Search Brief'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-w-[40px] min-h-[40px] inline-flex items-center justify-center p-2 border border-[#E2E8F0] text-[#062B49] hover:border-[#009DA5] rounded-lg cursor-pointer"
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
                <p className="text-xs font-semibold text-[#007A80]">
                  Brief logged · 4-hour partner response
                </p>
                <h3 className="font-heading font-bold text-lg text-[#062B49] mt-1">
                  Thank you, {name}. Your enquiry is confirmed.
                </h3>
                <p className="text-sm text-[#475569] mt-1">
                  A specialist partner will review sub-sector exclusivity and
                  contact you directly to calibrate your search targets.
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 bg-white border border-[#E2E8F0] p-5 rounded-xl text-sm">
              <div>
                <span className="text-xs text-[#64748B] block">Reference</span>
                <span className="font-semibold text-[#062B49] tabular-nums">
                  {submittedRef}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">
                  Organisation
                </span>
                <span className="font-semibold text-[#062B49]">
                  {organisation}
                </span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">Vertical</span>
                <span className="font-semibold text-[#062B49]">{vertical}</span>
              </div>
              <div>
                <span className="text-xs text-[#64748B] block">
                  Sector &amp; Placement
                </span>
                <span className="font-semibold text-[#062B49]">
                  {sector} · {placementType} ({urgency})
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
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                  placeholder="Company name"
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                />
                {errors.email && (
                  <p className="text-xs text-red-700 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="brief-vertical"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Practice vertical
                </label>
                <select
                  id="brief-vertical"
                  value={vertical}
                  onChange={(e) => setVertical(e.target.value)}
                  className="w-full min-h-[44px] px-3 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {availableVerticals.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-sector"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Sector / Build System
                </label>
                <select
                  id="brief-sector"
                  value={sector}
                  onChange={(e) => {
                    const nextSec = e.target.value as SectorOption;
                    setSector(nextSec);
                    const nextList =
                      nextSec === 'Modular & Volumetric Offsite'
                        ? MODULAR_VERTICAL_OPTIONS
                        : CONSTRUCTION_VERTICAL_OPTIONS;
                    if (!nextList.includes(vertical)) {
                      setVertical(nextList[0]);
                    }
                  }}
                  className="w-full min-h-[44px] px-3 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {SECTOR_CHOICES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="brief-placement"
                  className="block text-xs font-medium text-[#062B49] mb-1.5"
                >
                  Placement type
                </label>
                <select
                  id="brief-placement"
                  value={placementType}
                  onChange={(e) =>
                    setPlacementType(e.target.value as PlacementTypeOption)
                  }
                  className="w-full min-h-[44px] px-3 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                >
                  {PLACEMENT_CHOICES.map((p) => (
                    <option key={p} value={p}>
                      {p}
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
                  className="w-full min-h-[44px] px-3 py-2.5 text-base sm:text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                placeholder="Outline target role, permanent or temporary staffing, location, and any sector exclusivity or clearance requirements"
                className="w-full px-3.5 py-2.5 text-base sm:text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                Keep company identity confidential prior to bilateral NDA and
                exclusivity check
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
                  className="px-5 py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  Submit Search Brief
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
