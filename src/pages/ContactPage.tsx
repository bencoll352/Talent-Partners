import { useState } from 'react';
import type { FormEvent } from 'react';
import {
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { BrandIconBadge } from '../components/BrandIconBadge';
import type { ClientBriefPrefill } from '../components/ClientBriefModal';
import type { PlacementTypeOption, SectorOption } from '../data/siteData';

interface ContactPageProps {
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
  onOpenCandidateDrawer: () => void;
}

const ENQUIRY_TYPES = [
  'Submit a Permanent Search Brief',
  'Request Temporary / Contract Staff',
  'Sector Exclusivity & Availability Enquiry',
  'General Consultation',
];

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

export function ContactPage({
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: ContactPageProps) {
  const [enquiryType, setEnquiryType] = useState(ENQUIRY_TYPES[0]);
  const [sector, setSector] = useState<SectorOption>(
    'Modular & Volumetric Offsite'
  );
  const [placementType, setPlacementType] =
    useState<PlacementTypeOption>('Permanent');
  const [name, setName] = useState('');
  const [roleTitle, setRoleTitle] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [ndaRequired, setNdaRequired] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!organisation.trim())
      next.organisation = 'Please enter your organisation name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please provide a valid work email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please outline your hiring requirement or enquiry.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const code = Math.floor(100 + Math.random() * 899);
    setSubmittedRef(`TP-CON-${code}`);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setName('');
    setRoleTitle('');
    setOrganisation('');
    setEmail('');
    setPhone('');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 bg-[#F8F9FA] border-b border-[#E2E8F0]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#007A80] mb-2">
            CONTACT TALENT PARTNERS
          </p>
          <h1
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-[#062B49] leading-tight"
          >
            Speak Directly With a Senior Search Partner
          </h1>
          <p className="mt-3 text-base sm:text-lg text-[#475569] leading-relaxed">
            Whether you need to check sub-sector exclusivity, brief a Permanent
            executive search, or mobilise Temporary construction or modular
            staff—our partners respond within 4 business hours.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Search Desk & Quick Actions */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-[#062B49] text-white border border-[#062B49] rounded-xl p-6 sm:p-8 space-y-6 shadow-md">
              <div className="space-y-1.5 pb-4 border-b border-white/10">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#38C6CE]">
                  EXECUTIVE SEARCH DESK
                </p>
                <h2 className="font-heading text-xl font-bold text-white">
                  Direct Partner Contact
                </h2>
              </div>

              <ul className="space-y-4 text-sm text-[#CBD5E1]">
                <li className="flex items-start gap-3">
                  <Mail
                    className="w-5 h-5 text-[#38C6CE] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#94A3B8] block">
                      Mandates &amp; Exclusivity
                    </span>
                    <a
                      href="mailto:mandates@talentpartners-mmc.co.uk"
                      className="font-semibold text-white hover:text-[#38C6CE] transition-colors whitespace-nowrap"
                    >
                      mandates@talentpartners-mmc.co.uk
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone
                    className="w-5 h-5 text-[#38C6CE] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#94A3B8] block">
                      Direct Line
                    </span>
                    <a
                      href="tel:+442079460820"
                      className="font-semibold text-white hover:text-[#38C6CE] transition-colors tabular-nums"
                    >
                      +44 (0) 20 7946 0820
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin
                    className="w-5 h-5 text-[#38C6CE] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#94A3B8] block">
                      London Office · UK &amp; Europe Coverage
                    </span>
                    <span className="font-medium text-white">
                      14 Bishopsgate, London EC2N 4BQ
                    </span>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock
                    className="w-5 h-5 text-[#38C6CE] shrink-0 mt-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <div>
                    <span className="text-xs text-[#94A3B8] block">
                      Partner Response SLA
                    </span>
                    <span className="font-medium text-white">
                      Direct senior partner reply within 4 business hours
                    </span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Quick Action Cards */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 space-y-4">
              <div className="flex items-start gap-3.5">
                <BrandIconBadge icon={ShieldCheck} variant="navy" size="md" />
                <div className="space-y-1">
                  <h3 className="font-heading text-sm font-bold text-[#062B49]">
                    Check Sub-Sector Exclusivity
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Confirm whether we currently hold an active mandate in your
                    specific modular or construction sub-sector.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onOpenClientBrief({
                        enquiryType:
                          'Sector Exclusivity & Availability Enquiry',
                      })
                    }
                    className="text-xs font-semibold text-[#007A80] hover:text-[#062B49] cursor-pointer pt-1"
                  >
                    Open Exclusivity Check →
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#E2E8F0] flex items-start gap-3.5">
                <BrandIconBadge icon={UserPlus} variant="navy" size="md" />
                <div className="space-y-1">
                  <h3 className="font-heading text-sm font-bold text-[#062B49]">
                    Senior Candidate Registration
                  </h3>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    Submit your CV confidentially under our zero-forwarding
                    guarantee for permanent or temporary mandates.
                  </p>
                  <button
                    type="button"
                    onClick={onOpenCandidateDrawer}
                    className="text-xs font-semibold text-[#007A80] hover:text-[#062B49] cursor-pointer pt-1"
                  >
                    Join Talent Network →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Embedded Contact & Brief Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-xl p-6 sm:p-8 shadow-xs">
              {submittedRef ? (
                <div className="space-y-6">
                  <div className="p-5 bg-[#F8F9FA] border border-[#E2E8F0] rounded-xl flex items-start gap-4">
                    <CheckCircle2
                      className="w-5 h-5 text-[#009DA5] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#007A80]">
                        Enquiry logged · Reference {submittedRef}
                      </p>
                      <h2 className="font-heading text-lg font-bold text-[#062B49] mt-1">
                        Thank you, {name}. Your enquiry has been received.
                      </h2>
                      <p className="text-sm text-[#475569] mt-1 leading-relaxed">
                        A specialist search partner covering {sector} ({placementType})
                        will review sector availability and contact you within 4
                        business hours.
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={resetForm}
                    className="px-5 py-2.5 bg-[#062B49] hover:bg-[#041D32] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                  >
                    Send Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="pb-4 border-b border-[#E2E8F0]">
                    <h2 className="font-heading text-xl font-bold text-[#062B49]">
                      Send a Direct Enquiry
                    </h2>
                    <p className="text-sm text-[#475569] mt-1">
                      Tell us whether you are hiring Permanent leaders or
                      Temporary specialists across Modular or Construction.
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                      <label
                        htmlFor="contact-enquiry-type"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Enquiry type
                      </label>
                      <select
                        id="contact-enquiry-type"
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                      >
                        {ENQUIRY_TYPES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-sector"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Sector
                      </label>
                      <select
                        id="contact-sector"
                        value={sector}
                        onChange={(e) =>
                          setSector(e.target.value as SectorOption)
                        }
                        className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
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
                        htmlFor="contact-placement"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Placement type
                      </label>
                      <select
                        id="contact-placement"
                        value={placementType}
                        onChange={(e) =>
                          setPlacementType(e.target.value as PlacementTypeOption)
                        }
                        className="w-full px-3 py-2.5 text-sm border border-[#E2E8F0] bg-white focus:border-[#009DA5] focus:outline-none rounded-lg"
                      >
                        {PLACEMENT_CHOICES.map((p) => (
                          <option key={p} value={p}>
                            {p}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Full name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alistair Vance"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                      />
                      {errors.name && (
                        <p className="text-xs text-red-700 mt-1">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-role"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Your title / role
                      </label>
                      <input
                        id="contact-role"
                        type="text"
                        value={roleTitle}
                        onChange={(e) => setRoleTitle(e.target.value)}
                        placeholder="Managing Director / Operations Director"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-org"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Organisation *
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={organisation}
                        onChange={(e) => setOrganisation(e.target.value)}
                        placeholder="Company name"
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
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#062B49] mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.co.uk"
                        className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                      />
                      {errors.email && (
                        <p className="text-xs text-red-700 mt-1">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-[#062B49] mb-1.5"
                    >
                      Direct telephone (optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+44 7700 900000"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#062B49] mb-1.5"
                    >
                      Enquiry / search requirements *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline the target role(s), permanent or temporary staffing, location, and any exclusivity considerations"
                      className="w-full px-3.5 py-2.5 text-sm border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-lg"
                    />
                    {errors.message && (
                      <p className="text-xs text-red-700 mt-1">
                        {errors.message}
                      </p>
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
                      Treat this enquiry under strict bilateral confidentiality
                      and run an exclusivity check before any market outreach
                    </span>
                  </label>

                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0]">
                    <span className="text-xs text-[#64748B]">
                      Strict confidentiality · Zero CV forwarding
                    </span>
                    <button
                      type="submit"
                      className="px-6 py-3 bg-[#009DA5] hover:bg-[#007A80] text-white text-sm font-semibold rounded-lg transition-colors cursor-pointer"
                    >
                      Send Enquiry →
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
