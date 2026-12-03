import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Compass,
  Copy,
  Layers,
  Lock,
  RotateCcw,
  Send,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import type {
  PageRoute,
  PlacementTypeOption,
  SectorOption,
} from '../data/siteData';
import type { CandidateDrawerPrefill } from './CandidateDrawer';
import type { ClientBriefPrefill } from './ClientBriefModal';

interface PartnerPlusChatProps {
  currentPage: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenClientBrief: (prefill?: ClientBriefPrefill | null) => void;
  onOpenCandidateDrawer: (prefill?: CandidateDrawerPrefill | null) => void;
}

type TrackId = 'menu' | 'track-a' | 'track-b' | 'track-c';

type ChatCardData =
  | {
      kind: 'exclusivity';
      refCode: string;
      practiceArea: string;
      subSector: string;
      region: string;
      targetRole: string;
      companyName: string;
      workEmail: string;
      summaryText: string;
      briefPrefill: ClientBriefPrefill;
    }
  | {
      kind: 'temp-cover';
      refCode: string;
      environment: string;
      roleNeeded: string;
      startWindow: string;
      location: string;
      contactName: string;
      companyName: string;
      contactDetail: string;
      summaryText: string;
      briefPrefill: ClientBriefPrefill;
    }
  | {
      kind: 'candidate';
      refCode: string;
      discipline: string;
      engagement: string;
      fullName: string;
      contactHandle: string;
      summaryText: string;
      drawerPrefill: CandidateDrawerPrefill;
    };

interface ChatMessage {
  id: string;
  sender: 'assistant' | 'user';
  text: string;
  card?: ChatCardData;
  actionButton?: {
    label: string;
    onAction: 'open-brief' | 'open-contact';
  };
}

const TOOLTIP_DISMISSED_KEY = 'partnerplus_tooltip_dismissed';

const FREE_EMAIL_DOMAINS = new Set([
  'gmail.com',
  'googlemail.com',
  'yahoo.com',
  'yahoo.co.uk',
  'hotmail.com',
  'hotmail.co.uk',
  'outlook.com',
  'live.com',
  'live.co.uk',
  'msn.com',
  'icloud.com',
  'me.com',
  'aol.com',
  'protonmail.com',
]);

const MODULAR_SUBSECTORS = [
  'Cat 1 Volumetric',
  '2D Panelised / CLT',
  'MEP Pods & Turnkey',
];

const CONSTRUCTION_SUBSECTORS = [
  'Tier-1 / Regional Main Contracting',
  'Residential & BTR',
  'Civils & Infrastructure',
  'MEP & Building Services',
];

const TRACK_A_ROLES = [
  'Board / C-Suite',
  'Commercial & QS',
  'Pre-Construction / DfMA',
  'Factory / Site Operations',
];

const TRACK_B_ENVIRONMENTS = [
  'Modular Site / Craneage',
  'Main Contracting / Build',
  'Civil Engineering',
  'MEP & Commissioning',
];

const TRACK_B_ROLES = [
  'SMSTS Site Manager',
  'CPCS Appointed Person / Crane',
  'Freelance Senior QS',
  'Contracts / Project Manager',
  'MEP / Commissioning Lead',
  'QA/QC / Factory Lead',
];

const TRACK_B_WINDOWS = [
  'Within 72 Hours',
  'Within 7 Days',
  'Next 2–4 Weeks',
];

const TRACK_C_DISCIPLINES = [
  'Executive & Board',
  'Commercial & Surveying',
  'Pre-Construction & DfMA',
  'Factory & Lean Ops',
  'Site, Civils & MEP Delivery',
];

const TRACK_C_ENGAGEMENTS = [
  'Permanent Leadership',
  'Contract / Interim',
  'Open to Both',
];

function getOpeningGreeting(page: PageRoute): string {
  if (page === '/modular-recruitment') {
    return 'Welcome to PartnerPlus. Looking for permanent DfMA, plant, or board leadership—or 3–7 day temporary CPCS crane and modular site cover? Select an option below or ask a question.';
  }
  if (page === '/construction-recruitment') {
    return 'Welcome to PartnerPlus. Need permanent Commercial, Pre-Construction, or Operations leadership—or urgent SMSTS site and MEP cover? Choose a track below to get started.';
  }
  if (page === '/insights') {
    return 'Welcome to PartnerPlus. Want to discuss how BSA Gateway 2, infrastructure hiring trends, or modular leadership affect your next mandate? Select a track or ask a question.';
  }
  return "Get Ready: Get Set. I’m PartnerPlus, your direct Talent Partners search desk. How can I help today?";
}

function generateRefCode(): string {
  const num = Math.floor(1000 + Math.random() * 8999);
  return `TP-PP-${num}`;
}

function mapPracticeToSector(practiceArea: string, subSector: string): SectorOption {
  if (practiceArea.toLowerCase().includes('modular')) {
    return 'Modular & Volumetric Offsite';
  }
  if (subSector.toLowerCase().includes('civil')) {
    return 'Civil Engineering & Infrastructure';
  }
  if (subSector.toLowerCase().includes('mep')) {
    return 'MEP & Building Services';
  }
  return 'Main Contracting (Commercial / Residential)';
}

function mapPracticeToVertical(
  practiceArea: string,
  roleLabel: string
): string {
  const isModular = practiceArea.toLowerCase().includes('modular');
  const lowerRole = roleLabel.toLowerCase();
  if (isModular) {
    if (lowerRole.includes('board') || lowerRole.includes('c-suite')) {
      return 'Modular Executive & Board';
    }
    if (
      lowerRole.includes('commercial') ||
      lowerRole.includes('dfma') ||
      lowerRole.includes('design')
    ) {
      return 'DfMA, Modular Design & Commercial';
    }
    if (lowerRole.includes('factory') || lowerRole.includes('qa')) {
      return 'Factory Operations, Lean & QA/QC';
    }
    return 'Modular Site, Crane & Installation';
  }

  if (lowerRole.includes('board') || lowerRole.includes('c-suite')) {
    return 'Construction Board & Operations';
  }
  if (lowerRole.includes('commercial') || lowerRole.includes('qs')) {
    return 'Commercial, QS & Procurement';
  }
  if (lowerRole.includes('pre-con') || lowerRole.includes('dfma')) {
    return 'Pre-Construction, Estimating & Design';
  }
  return 'Site, Civils & MEP Delivery';
}

function mapTempEnvironmentToSector(environment: string): SectorOption {
  if (environment.toLowerCase().includes('modular')) {
    return 'Modular & Volumetric Offsite';
  }
  if (environment.toLowerCase().includes('civil')) {
    return 'Civil Engineering & Infrastructure';
  }
  if (environment.toLowerCase().includes('mep')) {
    return 'MEP & Building Services';
  }
  return 'Main Contracting (Commercial / Residential)';
}

function mapCandidateDisciplineToVertical(discipline: string): string {
  switch (discipline) {
    case 'Executive & Board':
      return 'Modular Executive & Board';
    case 'Commercial & Surveying':
      return 'Commercial, QS & Procurement';
    case 'Pre-Construction & DfMA':
      return 'DfMA, Modular Design & Commercial';
    case 'Factory & Lean Ops':
      return 'Factory Operations, Lean & QA/QC';
    default:
      return 'Site, Civils & MEP Delivery';
  }
}

export function PartnerPlusChat({
  currentPage,
  onNavigate,
  onOpenClientBrief,
  onOpenCandidateDrawer,
}: PartnerPlusChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [track, setTrack] = useState<TrackId>('menu');
  const [step, setStep] = useState<number>(0);

  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'init-greeting',
      sender: 'assistant',
      text: getOpeningGreeting(currentPage),
    },
  ]);

  const [freeText, setFreeText] = useState('');
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  // Track A state
  const [aPractice, setAPractice] = useState('');
  const [aSubSector, setASubSector] = useState('');
  const [aRegionInput, setARegionInput] = useState('');
  const [aRole, setARole] = useState('');
  const [aCustomRole, setACustomRole] = useState('');
  const [aCompany, setACompany] = useState('');
  const [aEmail, setAEmail] = useState('');
  const [aError, setAError] = useState<string | null>(null);

  // Track B state
  const [bEnvironment, setBEnvironment] = useState('');
  const [bRole, setBRole] = useState('');
  const [bCustomRole, setBCustomRole] = useState('');
  const [bLocation, setBLocation] = useState('');
  const [bStartWindow, setBStartWindow] = useState('');
  const [bName, setBName] = useState('');
  const [bCompany, setBCompany] = useState('');
  const [bContact, setBContact] = useState('');
  const [bError, setBError] = useState<string | null>(null);

  // Track C state
  const [cDiscipline, setCDiscipline] = useState('');
  const [cEngagement, setCEngagement] = useState('');
  const [cFullName, setCFullName] = useState('');
  const [cContactHandle, setCContactHandle] = useState('');
  const [cError, setCError] = useState<string | null>(null);

  const scrollAnchorRef = useRef<HTMLDivElement | null>(null);

  // Update initial greeting automatically when user navigates while still on main menu with 1 greeting
  useEffect(() => {
    setMessages((prev) => {
      if (track === 'menu' && prev.length === 1 && prev[0].id === 'init-greeting') {
        return [
          {
            id: 'init-greeting',
            sender: 'assistant',
            text: getOpeningGreeting(currentPage),
          },
        ];
      }
      return prev;
    });
  }, [currentPage, track]);

  // 8-second subtle tooltip prompt
  useEffect(() => {
    if (isOpen) {
      setShowTooltip(false);
      return;
    }
    try {
      if (sessionStorage.getItem(TOOLTIP_DISMISSED_KEY) === '1') {
        return;
      }
    } catch {
      // Ignore storage access restrictions
    }
    const timer = window.setTimeout(() => {
      setShowTooltip(true);
    }, 8000);
    return () => window.clearTimeout(timer);
  }, [isOpen]);

  // Auto-scroll chat log when messages or steps update
  useEffect(() => {
    if (!isOpen) return;
    scrollAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [isOpen, messages, step, track]);

  // Escape key closes chat
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const dismissTooltip = () => {
    setShowTooltip(false);
    try {
      sessionStorage.setItem(TOOLTIP_DISMISSED_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const openChat = () => {
    dismissTooltip();
    setIsOpen(true);
  };

  const appendMessage = (msg: Omit<ChatMessage, 'id'>) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}` },
    ]);
  };

  const handleReset = () => {
    setTrack('menu');
    setStep(0);
    setAPractice('');
    setASubSector('');
    setARegionInput('');
    setARole('');
    setACustomRole('');
    setACompany('');
    setAEmail('');
    setAError(null);

    setBEnvironment('');
    setBRole('');
    setBCustomRole('');
    setBLocation('');
    setBStartWindow('');
    setBName('');
    setBCompany('');
    setBContact('');
    setBError(null);

    setCDiscipline('');
    setCEngagement('');
    setCFullName('');
    setCContactHandle('');
    setCError(null);

    setMessages([
      {
        id: 'init-greeting',
        sender: 'assistant',
        text: getOpeningGreeting(currentPage),
      },
    ]);
  };

  const handleCopySummary = async (refCode: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRef(refCode);
      window.setTimeout(() => setCopiedRef(null), 2200);
    } catch {
      setCopiedRef(refCode);
      window.setTimeout(() => setCopiedRef(null), 2200);
    }
  };

  // Start tracks from main menu
  const startTrack = (selectedTrack: Exclude<TrackId, 'menu'>) => {
    if (selectedTrack === 'track-a') {
      appendMessage({
        sender: 'user',
        text: 'Check Sector Exclusivity & Hire',
      });
      setTrack('track-a');
      setStep(1);
      appendMessage({
        sender: 'assistant',
        text: 'Step 1 of 4 — Select the Talent Partners practice area for your permanent mandate or exclusivity check:',
      });
    } else if (selectedTrack === 'track-b') {
      appendMessage({
        sender: 'user',
        text: 'Urgent Temp / Site Cover (3–7 Days)',
      });
      setTrack('track-b');
      setStep(1);
      appendMessage({
        sender: 'assistant',
        text: 'Step 1 of 4 — Select your project environment so we can mobilise accredited temporary or contract cover:',
      });
    } else {
      appendMessage({
        sender: 'user',
        text: 'Confidential Candidate Enquiry',
      });
      setTrack('track-c');
      setStep(1);
      appendMessage({
        sender: 'assistant',
        text: 'Step 1 of 3 — Under our zero-forwarding guarantee, select your primary discipline:',
      });
    }
  };

  // Track A handlers
  const handleTrackAPractice = (practice: string) => {
    setAPractice(practice);
    appendMessage({ sender: 'user', text: practice });
    setStep(2);
    appendMessage({
      sender: 'assistant',
      text: `Step 2 of 4 — Choose your ${
        practice.toLowerCase().includes('modular')
          ? 'offsite sub-sector'
          : 'construction sub-sector'
      } and enter your target UK/European region or patch:`,
    });
  };

  const handleTrackASubSector = (sub: string) => {
    setASubSector(sub);
    const region = aRegionInput.trim() || 'UK-Wide';
    appendMessage({ sender: 'user', text: `${sub} (${region})` });
    setStep(3);
    appendMessage({
      sender: 'assistant',
      text: 'Step 3 of 4 — Select the target role level or enter a custom role title:',
    });
  };

  const handleTrackARole = (roleLabel: string) => {
    const clean = roleLabel.trim();
    if (!clean) return;
    setARole(clean);
    appendMessage({ sender: 'user', text: clean });
    setStep(4);
    appendMessage({
      sender: 'assistant',
      text: 'Step 4 of 4 — Enter your organisation name and verified work email to check live sub-sector availability:',
    });
  };

  const handleTrackASubmit = (e: FormEvent) => {
    e.preventDefault();
    const company = aCompany.trim();
    const email = aEmail.trim().toLowerCase();

    if (!company) {
      setAError('Please enter your company name.');
      return;
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setAError('Please enter a valid company email address.');
      return;
    }
    const domain = email.split('@')[1] ?? '';
    if (FREE_EMAIL_DOMAINS.has(domain)) {
      setAError(
        "To protect our clients' off-limits lists, sub-sector exclusivity checks require a verified company email address."
      );
      return;
    }

    setAError(null);
    const region = aRegionInput.trim() || 'UK-Wide';
    const refCode = generateRefCode();
    const sectorOption = mapPracticeToSector(aPractice, aSubSector);
    const vertical = mapPracticeToVertical(aPractice, aRole);

    const summaryText = [
      `[PARTNERPLUS // EXCLUSIVITY CHECK]`,
      `Ref: ${refCode}`,
      `Practice: ${aPractice}`,
      `Sub-Sector & Region: ${aSubSector} (${region})`,
      `Target Role: ${aRole}`,
      `Organisation: ${company}`,
      `Work Email: ${email}`,
    ].join('\n');

    appendMessage({
      sender: 'user',
      text: `${company} (${email})`,
    });

    setStep(5);
    appendMessage({
      sender: 'assistant',
      text: `Thank you. A Talent Partners Director will verify ${aSubSector} exclusivity in ${region} and respond to ${email} within 2 business hours.`,
      card: {
        kind: 'exclusivity',
        refCode,
        practiceArea: aPractice,
        subSector: aSubSector,
        region,
        targetRole: aRole,
        companyName: company,
        workEmail: email,
        summaryText,
        briefPrefill: {
          enquiryType: 'Sector Exclusivity & Availability Enquiry',
          sector: sectorOption,
          vertical,
          roleTitle: aRole,
          placementType: 'Permanent',
          organisation: company,
          email,
          summaryNote: `PartnerPlus Ref: ${refCode} | Sub-sector: ${aSubSector} (${region})`,
        },
      },
    });
  };

  // Track B handlers
  const handleTrackBEnvironment = (env: string) => {
    setBEnvironment(env);
    appendMessage({ sender: 'user', text: env });
    setStep(2);
    appendMessage({
      sender: 'assistant',
      text: 'Step 2 of 4 — Select the temporary or contract role required (or type your own):',
    });
  };

  const handleTrackBRole = (roleLabel: string) => {
    const clean = roleLabel.trim();
    if (!clean) return;
    setBRole(clean);
    appendMessage({ sender: 'user', text: clean });
    setStep(3);
    appendMessage({
      sender: 'assistant',
      text: 'Step 3 of 4 — Enter the site town/postcode (optional) and choose your required start window:',
    });
  };

  const handleTrackBWindow = (windowChoice: string) => {
    setBStartWindow(windowChoice);
    const loc = bLocation.trim() || 'UK-Wide';
    appendMessage({ sender: 'user', text: `${windowChoice} · ${loc}` });
    setStep(4);
    appendMessage({
      sender: 'assistant',
      text: 'Step 4 of 4 — Provide your name, company, and email/direct contact so our rapid bench team can send vetted profiles immediately:',
    });
  };

  const handleTrackBSubmit = (e: FormEvent) => {
    e.preventDefault();
    const contactName = bName.trim();
    const company = bCompany.trim();
    const contact = bContact.trim();
    if (!contactName || !company || !contact) {
      setBError('Please complete your name, company, and contact email/phone.');
      return;
    }
    setBError(null);

    const loc = bLocation.trim() || 'UK-Wide';
    const refCode = generateRefCode();
    const sectorOption = mapTempEnvironmentToSector(bEnvironment);
    const vertical = bEnvironment.toLowerCase().includes('modular')
      ? 'Modular Site, Crane & Installation'
      : 'Site, Civils & MEP Delivery';
    const placementType: PlacementTypeOption = 'Temporary / Contract';
    const isEmail = contact.includes('@');

    const summaryText = [
      `[PARTNERPLUS // 3–7 DAY COVER]`,
      `Ref: ${refCode}`,
      `Environment: ${bEnvironment}`,
      `Role Needed: ${bRole}`,
      `Start Window & Site: ${bStartWindow} · ${loc}`,
      `Contact: ${contactName}, ${company} (${contact})`,
    ].join('\n');

    appendMessage({
      sender: 'user',
      text: `${contactName} · ${company} (${contact})`,
    });

    setStep(5);
    appendMessage({
      sender: 'assistant',
      text: `Priority Mobilisation logged (${refCode}). Our accredited temporary bench across SMSTS, CPCS AP, RICS & MCIOB is being checked now.`,
      card: {
        kind: 'temp-cover',
        refCode,
        environment: bEnvironment,
        roleNeeded: bRole,
        startWindow: bStartWindow,
        location: loc,
        contactName,
        companyName: company,
        contactDetail: contact,
        summaryText,
        briefPrefill: {
          enquiryType: 'Temporary / Contract Site & Factory Cover',
          sector: sectorOption,
          vertical,
          roleTitle: bRole,
          placementType,
          urgency: 'Project Mobilisation',
          name: contactName,
          organisation: company,
          email: isEmail ? contact : '',
          summaryNote: `PartnerPlus Ref: ${refCode} | Environment: ${bEnvironment} | Start: ${bStartWindow} | Site: ${loc}${
            isEmail ? '' : ` | Direct Contact: ${contact}`
          }`,
        },
      },
    });
  };

  // Track C handlers
  const handleTrackCDiscipline = (discipline: string) => {
    setCDiscipline(discipline);
    appendMessage({ sender: 'user', text: discipline });
    setStep(2);
    appendMessage({
      sender: 'assistant',
      text: 'Step 2 of 3 — What is your engagement preference?',
    });
  };

  const handleTrackCEngagement = (eng: string) => {
    setCEngagement(eng);
    appendMessage({ sender: 'user', text: eng });
    setStep(3);
    appendMessage({
      sender: 'assistant',
      text: 'Step 3 of 3 — Enter your name and LinkedIn URL or private email for a confidential partner call:',
    });
  };

  const handleTrackCSubmit = (e: FormEvent) => {
    e.preventDefault();
    const fullName = cFullName.trim();
    const handle = cContactHandle.trim();
    if (!fullName || !handle) {
      setCError('Please enter your name and LinkedIn URL or email.');
      return;
    }
    setCError(null);

    const refCode = generateRefCode();
    const mappedEng =
      cEngagement === 'Permanent Leadership'
        ? 'Permanent'
        : cEngagement === 'Contract / Interim'
          ? 'Temporary / Contract'
          : 'Open to Permanent & Temporary';
    const isLinkedIn = handle.toLowerCase().includes('linkedin');

    const summaryText = [
      `[PARTNERPLUS // CONFIDENTIAL TALENT]`,
      `Ref: ${refCode}`,
      `Name: ${fullName}`,
      `Discipline: ${cDiscipline}`,
      `Engagement: ${cEngagement}`,
      `Profile / Email: ${handle}`,
    ].join('\n');

    appendMessage({
      sender: 'user',
      text: `${fullName} · ${handle}`,
    });

    setStep(4);
    appendMessage({
      sender: 'assistant',
      text: 'Your details are locked privately under UK GDPR. Attach your CV cleanly in our Talent Drawer whenever you are ready—never shared without explicit permission.',
      card: {
        kind: 'candidate',
        refCode,
        discipline: cDiscipline,
        engagement: cEngagement,
        fullName,
        contactHandle: handle,
        summaryText,
        drawerPrefill: {
          fullName,
          specialism: mapCandidateDisciplineToVertical(cDiscipline),
          engagementPreference: mappedEng,
          email: isLinkedIn ? '' : handle,
          linkedinUrl: isLinkedIn ? handle : '',
        },
      },
    });
  };

  // Free-text Q&A Intelligence
  const handleFreeTextSubmit = (e: FormEvent) => {
    e.preventDefault();
    const query = freeText.trim();
    if (!query) return;
    setFreeText('');
    appendMessage({ sender: 'user', text: query });

    const q = query.toLowerCase();

    if (
      q.includes('exclusiv') ||
      q.includes('non-compete') ||
      q.includes('non compete') ||
      q.includes('conflict') ||
      q.includes('rival') ||
      q.includes('off-limit') ||
      q.includes('off limit')
    ) {
      appendMessage({
        sender: 'assistant',
        text: 'We operate a strict One Organisation Per Sub-Sector guarantee. We never represent rival bidders or competing offsite manufacturers within your agreed sub-sector and regional tier simultaneously—keeping your off-limits list and market intelligence 100% protected.',
        actionButton: {
          label: 'Open Client Brief & Exclusivity Check →',
          onAction: 'open-brief',
        },
      });
      return;
    }

    if (
      q.includes('fee') ||
      q.includes('cost') ||
      q.includes('price') ||
      q.includes('retainer') ||
      q.includes('contingent') ||
      q.includes('rate') ||
      q.includes('model')
    ) {
      appendMessage({
        sender: 'assistant',
        text: 'We work across three transparent commercial models: Retained Executive Search (for Board, C-Suite & critical leadership), Exclusive Contingent Search (backed by sub-sector alignment), and Rapid Temporary / Contract Mobilisation (3–7 day turnaround for accredited site and factory specialists).',
        actionButton: {
          label: 'Scope Fees & Brief in Modal →',
          onAction: 'open-brief',
        },
      });
      return;
    }

    if (
      q.includes('fast') ||
      q.includes('speed') ||
      q.includes('timeline') ||
      q.includes('how long') ||
      q.includes('day') ||
      q.includes('week') ||
      q.includes('quick') ||
      q.includes('shortlist') ||
      q.includes('urgent')
    ) {
      appendMessage({
        sender: 'assistant',
        text: 'Permanent leadership mandates deliver competency-calibrated shortlists within 14 calendar days. Accredited temporary and contract staff across SMSTS, CPCS AP, RICS, and MCIOB mobilise within 3–7 days (and often within 72 hours for critical site gaps).',
        actionButton: {
          label: 'Submit a Priority Brief →',
          onAction: 'open-brief',
        },
      });
      return;
    }

    if (
      q.includes('speak') ||
      q.includes('call') ||
      q.includes('partner') ||
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('human') ||
      q.includes('simon') ||
      q.includes('sim')
    ) {
      appendMessage({
        sender: 'assistant',
        text: 'You can reach our Executive Search Desk directly via sim@talentpartnersuk.com (senior partner reply within 4 business hours), submit a confidential brief in the modal, or open our Contact Us page.',
        actionButton: {
          label: 'Open Contact Us Page →',
          onAction: 'open-contact',
        },
      });
      return;
    }

    appendMessage({
      sender: 'assistant',
      text: 'I can help you verify sub-sector exclusivity, mobilise 3–7 day temporary site/factory cover, register confidentially as a senior candidate, or answer questions on fees and timelines. Choose one of the tracks below or ask another question.',
      actionButton: {
        label: 'Submit a Direct Search Brief →',
        onAction: 'open-brief',
      },
    });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-50 flex flex-col items-end">
      {/* 8-Second Dismissible Architectural Tooltip */}
      {!isOpen && showTooltip && (
        <div
          role="status"
          className="mb-3 max-w-[290px] bg-white border border-[#E2E8F0] border-l-4 border-l-[#009DA5] rounded-lg shadow-xl p-3.5 flex items-start gap-3"
        >
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-[#007A80]">
              PARTNERPLUS DESK
            </p>
            <p className="text-xs text-[#062B49] font-medium mt-0.5 leading-snug">
              Check sub-sector exclusivity or scope a brief in 30 seconds.
            </p>
            <button
              type="button"
              onClick={openChat}
              className="mt-2 text-xs font-semibold text-[#007A80] hover:text-[#062B49] cursor-pointer"
            >
              Launch PartnerPlus →
            </button>
          </div>
          <button
            type="button"
            onClick={dismissTooltip}
            aria-label="Dismiss PartnerPlus prompt"
            className="p-1 text-[#7A828A] hover:text-[#062B49] cursor-pointer shrink-0"
          >
            <X className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Launcher Button Pill */}
      {!isOpen && (
        <button
          type="button"
          onClick={openChat}
          aria-label="Open PartnerPlus digital search desk"
          className="group flex items-center gap-3 bg-[#062B49] hover:bg-[#041D32] text-white border border-[#009DA5]/50 rounded-lg px-4 py-2.5 shadow-xl transition-colors cursor-pointer min-h-[52px]"
        >
          <span
            className="relative w-9 h-9 rounded-md bg-[#009DA5] text-white flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Compass className="w-5 h-5" strokeWidth={1.75} />
            <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38C6CE] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#38C6CE] border border-[#062B49]" />
            </span>
          </span>
          <span className="text-left leading-tight pr-1">
            <span className="font-heading text-sm font-bold text-white block">
              PartnerPlus
            </span>
            <span className="text-[11px] font-medium text-[#38C6CE] block">
              Get Ready: Get Set
            </span>
          </span>
        </button>
      )}

      {/* Open Chat Window / Responsive Mobile Bottom Sheet */}
      {isOpen && (
        <section
          role="dialog"
          aria-label="PartnerPlus digital search desk"
          className="fixed inset-x-2 bottom-2 h-[82vh] sm:static sm:inset-auto sm:w-[400px] sm:h-[580px] max-h-[85vh] bg-white border border-[#E2E8F0] rounded-lg shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Architectural Navy Header */}
          <header className="bg-[#062B49] text-white px-4 py-3.5 border-b border-white/10 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div
                className="relative w-9 h-9 rounded-md bg-[#009DA5] text-white flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <Layers className="w-4 h-4" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h2 className="font-heading text-sm font-bold text-white truncate">
                    PartnerPlus
                  </h2>
                  <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#38C6CE]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38C6CE]" />
                    LIVE
                  </span>
                </div>
                <p className="text-[11px] text-[#CBD5E1] truncate">
                  Get Ready: Get Set · Search Desk
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Reset / Main Menu"
                aria-label="Reset conversation to main menu"
                className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#041D32] hover:bg-[#009DA5]/20 border border-white/15 text-[#CBD5E1] hover:text-white text-[11px] font-medium rounded-md transition-colors cursor-pointer min-h-[34px]"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Main Menu</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close PartnerPlus chat"
                className="inline-flex items-center justify-center w-8 h-8 border border-white/15 hover:border-[#009DA5] text-[#CBD5E1] hover:text-white rounded-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </header>

          {/* Persistent Track C Confidentiality Security Strip */}
          {track === 'track-c' && (
            <div className="bg-[#041D32] text-[#38C6CE] px-4 py-2 border-b border-[#009DA5]/30 flex items-center gap-2 shrink-0">
              <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.08em] leading-tight">
                100% CONFIDENTIAL // PROFILE NEVER SHARED WITHOUT EXPLICIT SIGN-OFF
              </span>
            </div>
          )}

          {/* Conversation Scroll Body */}
          <div className="flex-1 overflow-y-auto bg-[#F8F9FA] p-4 space-y-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#062B49] text-white'
                      : 'bg-white border border-[#E2E8F0] text-[#062B49]'
                  }`}
                >
                  <p>{msg.text}</p>

                  {msg.actionButton && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsOpen(false);
                        if (msg.actionButton?.onAction === 'open-contact') {
                          onNavigate('/contact');
                        } else {
                          onOpenClientBrief(null);
                        }
                      }}
                      className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      <span>{msg.actionButton.label}</span>
                    </button>
                  )}
                </div>

                {/* Structured Confirmation Summary Cards */}
                {msg.card && (
                  <div className="mt-2 w-full bg-white border border-[#E2E8F0] border-t-4 border-t-[#009DA5] rounded-lg p-3.5 space-y-3 shadow-xs">
                    {msg.card.kind === 'exclusivity' && (
                      <>
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#007A80]">
                            [PARTNERPLUS // EXCLUSIVITY CHECK]
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-[#062B49]">
                            {msg.card.refCode}
                          </span>
                        </div>
                        <dl className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <dt className="text-[#7A828A]">Practice</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.practiceArea}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Sub-Sector</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.subSector} ({msg.card.region})
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Target Role</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.targetRole}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Organisation</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.companyName}
                            </dd>
                          </div>
                        </dl>
                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopySummary(
                                msg.card!.refCode,
                                msg.card!.summaryText
                              )
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#CBD5E1] hover:border-[#062B49] text-[#062B49] text-xs font-semibold rounded-md cursor-pointer"
                          >
                            {copiedRef === msg.card.refCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#009DA5]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Summary</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (msg.card?.kind === 'exclusivity') {
                                setIsOpen(false);
                                onOpenClientBrief(msg.card.briefPrefill);
                              }
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                          >
                            <span>Complete Full Brief in Modal</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    )}

                    {msg.card.kind === 'temp-cover' && (
                      <>
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#007A80]">
                            [PARTNERPLUS // 3–7 DAY COVER]
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-[#062B49]">
                            {msg.card.refCode}
                          </span>
                        </div>
                        <dl className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <dt className="text-[#7A828A]">Environment</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.environment}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Role Needed</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.roleNeeded}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Start &amp; Site</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.startWindow} · {msg.card.location}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Contact</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.contactName} ({msg.card.companyName})
                            </dd>
                          </div>
                        </dl>
                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopySummary(
                                msg.card!.refCode,
                                msg.card!.summaryText
                              )
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#CBD5E1] hover:border-[#062B49] text-[#062B49] text-xs font-semibold rounded-md cursor-pointer"
                          >
                            {copiedRef === msg.card.refCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#009DA5]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Summary</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (msg.card?.kind === 'temp-cover') {
                                setIsOpen(false);
                                onOpenClientBrief(msg.card.briefPrefill);
                              }
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                          >
                            <span>Open Pre-Filled Brief</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    )}

                    {msg.card.kind === 'candidate' && (
                      <>
                        <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0]">
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#007A80]">
                            [PARTNERPLUS // CONFIDENTIAL TALENT]
                          </span>
                          <span className="text-[11px] font-mono font-semibold text-[#062B49]">
                            {msg.card.refCode}
                          </span>
                        </div>
                        <dl className="grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <dt className="text-[#7A828A]">Candidate</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.fullName}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Discipline</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.discipline}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Engagement</dt>
                            <dd className="font-semibold text-[#062B49]">
                              {msg.card.engagement}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-[#7A828A]">Handle / Email</dt>
                            <dd className="font-semibold text-[#062B49] truncate">
                              {msg.card.contactHandle}
                            </dd>
                          </div>
                        </dl>
                        <div className="flex flex-col sm:flex-row gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopySummary(
                                msg.card!.refCode,
                                msg.card!.summaryText
                              )
                            }
                            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 border border-[#CBD5E1] hover:border-[#062B49] text-[#062B49] text-xs font-semibold rounded-md cursor-pointer"
                          >
                            {copiedRef === msg.card.refCode ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#009DA5]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy Summary</span>
                              </>
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (msg.card?.kind === 'candidate') {
                                setIsOpen(false);
                                onOpenCandidateDrawer(msg.card.drawerPrefill);
                              }
                            }}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-[#062B49] hover:bg-[#041D32] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                          >
                            <span>Attach CV in Talent Drawer</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                )}
              </div>
            ))}

            {/* Default Quick-Reply Menu Chips */}
            {track === 'menu' && (
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => startTrack('track-a')}
                  className="w-full text-left p-3 bg-white border border-[#009DA5]/50 hover:border-[#009DA5] hover:bg-[#009DA5]/5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-md bg-[#062B49] text-[#38C6CE] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#062B49]">
                    Check Sector Exclusivity &amp; Hire
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => startTrack('track-b')}
                  className="w-full text-left p-3 bg-white border border-[#009DA5]/50 hover:border-[#009DA5] hover:bg-[#009DA5]/5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-md bg-[#062B49] text-[#38C6CE] flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#062B49]">
                    Urgent Temp / Site Cover (3–7 Days)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => startTrack('track-c')}
                  className="w-full text-left p-3 bg-white border border-[#009DA5]/50 hover:border-[#009DA5] hover:bg-[#009DA5]/5 rounded-lg flex items-center gap-3 transition-colors cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-md bg-[#062B49] text-[#38C6CE] flex items-center justify-center shrink-0">
                    <UserCheck className="w-4 h-4" />
                  </span>
                  <span className="text-xs font-semibold text-[#062B49]">
                    Confidential Candidate Enquiry
                  </span>
                </button>
              </div>
            )}

            {/* Track A Step Controls */}
            {track === 'track-a' && step === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  'Modular & Offsite Construction',
                  'Main Contracting, Civils & MEP',
                ].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleTrackAPractice(opt)}
                    className="px-3 py-2 bg-white border border-[#009DA5]/60 hover:bg-[#062B49] hover:text-white hover:border-[#062B49] text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}

            {track === 'track-a' && step === 2 && (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                <input
                  type="text"
                  value={aRegionInput}
                  onChange={(e) => setARegionInput(e.target.value)}
                  placeholder="Optional UK / EU region (e.g. Midlands, London, UK-Wide)"
                  aria-label="Target UK or European region"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <div className="flex flex-wrap gap-2">
                  {(aPractice.toLowerCase().includes('modular')
                    ? MODULAR_SUBSECTORS
                    : CONSTRUCTION_SUBSECTORS
                  ).map((sub) => (
                    <button
                      key={sub}
                      type="button"
                      onClick={() => handleTrackASubSector(sub)}
                      className="px-3 py-2 bg-[#F8F9FA] border border-[#009DA5]/50 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {track === 'track-a' && step === 3 && (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {TRACK_A_ROLES.map((roleOpt) => (
                    <button
                      key={roleOpt}
                      type="button"
                      onClick={() => handleTrackARole(roleOpt)}
                      className="px-3 py-2 bg-[#F8F9FA] border border-[#009DA5]/50 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      {roleOpt}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={aCustomRole}
                    onChange={(e) => setACustomRole(e.target.value)}
                    placeholder="Or type exact role title..."
                    aria-label="Custom role title"
                    className="flex-1 px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => handleTrackARole(aCustomRole)}
                    className="px-3 py-2 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Use
                  </button>
                </div>
              </div>
            )}

            {track === 'track-a' && step === 4 && (
              <form
                onSubmit={handleTrackASubmit}
                noValidate
                className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-2.5"
              >
                <input
                  type="text"
                  value={aCompany}
                  onChange={(e) => setACompany(e.target.value)}
                  placeholder="Company / organisation name *"
                  aria-label="Company name"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <input
                  type="email"
                  value={aEmail}
                  onChange={(e) => setAEmail(e.target.value)}
                  placeholder="Verified work email (e.g. name@company.co.uk) *"
                  aria-label="Verified work email"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                {aError && (
                  <p className="text-xs text-red-700 leading-snug">{aError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Check Sub-Sector Availability →
                </button>
              </form>
            )}

            {/* Track B Step Controls */}
            {track === 'track-b' && step === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {TRACK_B_ENVIRONMENTS.map((env) => (
                  <button
                    key={env}
                    type="button"
                    onClick={() => handleTrackBEnvironment(env)}
                    className="px-3 py-2 bg-white border border-[#009DA5]/60 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {env}
                  </button>
                ))}
              </div>
            )}

            {track === 'track-b' && step === 2 && (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                <div className="flex flex-wrap gap-2">
                  {TRACK_B_ROLES.map((roleOpt) => (
                    <button
                      key={roleOpt}
                      type="button"
                      onClick={() => handleTrackBRole(roleOpt)}
                      className="px-3 py-2 bg-[#F8F9FA] border border-[#009DA5]/50 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      {roleOpt}
                    </button>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={bCustomRole}
                    onChange={(e) => setBCustomRole(e.target.value)}
                    placeholder="Or type temporary role needed..."
                    aria-label="Custom temporary role"
                    className="flex-1 px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                  />
                  <button
                    type="button"
                    onClick={() => handleTrackBRole(bCustomRole)}
                    className="px-3 py-2 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md cursor-pointer"
                  >
                    Use
                  </button>
                </div>
              </div>
            )}

            {track === 'track-b' && step === 3 && (
              <div className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-3">
                <input
                  type="text"
                  value={bLocation}
                  onChange={(e) => setBLocation(e.target.value)}
                  placeholder="Site town or postcode (e.g. Leeds LS1 / Manchester)"
                  aria-label="Site town or postcode"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <div className="flex flex-wrap gap-2">
                  {TRACK_B_WINDOWS.map((win) => (
                    <button
                      key={win}
                      type="button"
                      onClick={() => handleTrackBWindow(win)}
                      className="px-3 py-2 bg-[#F8F9FA] border border-[#009DA5]/50 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                    >
                      {win}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {track === 'track-b' && step === 4 && (
              <form
                onSubmit={handleTrackBSubmit}
                noValidate
                className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-2.5"
              >
                <input
                  type="text"
                  value={bName}
                  onChange={(e) => setBName(e.target.value)}
                  placeholder="Your full name *"
                  aria-label="Your full name"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <input
                  type="text"
                  value={bCompany}
                  onChange={(e) => setBCompany(e.target.value)}
                  placeholder="Company name *"
                  aria-label="Company name"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <input
                  type="text"
                  value={bContact}
                  onChange={(e) => setBContact(e.target.value)}
                  placeholder="Email or direct contact number *"
                  aria-label="Email or direct contact"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                {bError && (
                  <p className="text-xs text-red-700 leading-snug">{bError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#009DA5] hover:bg-[#007A80] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Log Priority Mobilisation →
                </button>
              </form>
            )}

            {/* Track C Step Controls */}
            {track === 'track-c' && step === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {TRACK_C_DISCIPLINES.map((disc) => (
                  <button
                    key={disc}
                    type="button"
                    onClick={() => handleTrackCDiscipline(disc)}
                    className="px-3 py-2 bg-white border border-[#009DA5]/60 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {disc}
                  </button>
                ))}
              </div>
            )}

            {track === 'track-c' && step === 2 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {TRACK_C_ENGAGEMENTS.map((eng) => (
                  <button
                    key={eng}
                    type="button"
                    onClick={() => handleTrackCEngagement(eng)}
                    className="px-3 py-2 bg-white border border-[#009DA5]/60 hover:bg-[#062B49] hover:text-white text-[#062B49] text-xs font-semibold rounded-md transition-colors cursor-pointer"
                  >
                    {eng}
                  </button>
                ))}
              </div>
            )}

            {track === 'track-c' && step === 3 && (
              <form
                onSubmit={handleTrackCSubmit}
                noValidate
                className="bg-white border border-[#E2E8F0] rounded-lg p-3.5 space-y-2.5"
              >
                <input
                  type="text"
                  value={cFullName}
                  onChange={(e) => setCFullName(e.target.value)}
                  placeholder="Your full name *"
                  aria-label="Candidate full name"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                <input
                  type="text"
                  value={cContactHandle}
                  onChange={(e) => setCContactHandle(e.target.value)}
                  placeholder="LinkedIn URL or private email *"
                  aria-label="LinkedIn URL or private email"
                  className="w-full px-3 py-2 text-base sm:text-xs border border-[#E2E8F0] focus:border-[#009DA5] focus:outline-none rounded-md"
                />
                {cError && (
                  <p className="text-xs text-red-700 leading-snug">{cError}</p>
                )}
                <button
                  type="submit"
                  className="w-full py-2.5 bg-[#062B49] hover:bg-[#041D32] text-white text-xs font-semibold rounded-md transition-colors cursor-pointer"
                >
                  Lock Confidential Profile →
                </button>
              </form>
            )}

            <div ref={scrollAnchorRef} />
          </div>

          {/* Persistent Free-Text Question Composer */}
          <form
            onSubmit={handleFreeTextSubmit}
            className="bg-white border-t border-[#E2E8F0] p-3 flex items-center gap-2 shrink-0"
          >
            <input
              type="text"
              value={freeText}
              onChange={(e) => setFreeText(e.target.value)}
              placeholder="Ask about exclusivity, fees, or timelines..."
              aria-label="Ask PartnerPlus a question"
              className="flex-1 min-h-[40px] px-3 py-2 text-base sm:text-sm text-[#062B49] bg-[#F8F9FA] border border-[#E2E8F0] focus:border-[#009DA5] focus:bg-white focus:outline-none rounded-md"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="inline-flex items-center justify-center w-10 h-10 bg-[#009DA5] hover:bg-[#007A80] text-white rounded-md transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
}
