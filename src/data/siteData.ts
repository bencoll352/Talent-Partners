export type SpecialismId =
  | 'site-delivery'
  | 'dfma'
  | 'manufacturing'
  | 'executive';

export type SeniorityOption =
  | 'Project & Site Mgmt'
  | 'Design, QS & Planning'
  | 'Director'
  | 'C-Suite';

export type ConstructionSystemOption =
  | 'Volumetric Steel'
  | 'CLT & Timber'
  | 'Panelised LGS'
  | 'MEP Pods';

export type UrgencyOption =
  | 'Project Mobilisation'
  | 'Factory Scale-Up'
  | 'Confidential Replacement';

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Roles', href: '#roles', id: 'roles' },
  { label: 'Track Record', href: '#track-record', id: 'track-record' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'How We Search', href: '#process', id: 'process' },
  { label: 'Questions', href: '#faq', id: 'faq' },
];

export interface HeroMandateItem {
  roles: string;
  context: string;
  outcome: string;
}

export const HERO_RECENT_MANDATES: HeroMandateItem[] = [
  {
    roles: 'Modular Site Manager & Installation Manager',
    context: 'Turnkey commercial rollout · Interim',
    outcome: 'Placed in 6 days',
  },
  {
    roles: 'Security-Cleared Site Manager (SC) & PM',
    context: 'Defence & custodial estate · Permanent',
    outcome: 'Placed in 11 days',
  },
  {
    roles: 'Design Manager, Planner & Senior QS',
    context: 'Category 1 volumetric · Retained',
    outcome: 'Placed in 14 days',
  },
  {
    roles: 'Plant Director & Head of DfMA',
    context: 'Multi-line factory scale-up · Executive',
    outcome: 'Placed in 16 days',
  },
];

export interface HeroStat {
  value: string;
  label: string;
}

export const HERO_STATS: HeroStat[] = [
  { value: '96%', label: '12-month retention' },
  { value: '14 days', label: 'Typical shortlist' },
  { value: '100%', label: 'Modular & offsite' },
];

export interface RoleSpec {
  title: string;
  scope: string;
  typicalPackage: string;
}

export interface SpecialismVertical {
  id: SpecialismId;
  label: string;
  summary: string;
  roles: RoleSpec[];
}

export const SPECIALISM_TABS: SpecialismVertical[] = [
  {
    id: 'site-delivery',
    label: 'Site Delivery & M&E',
    summary:
      'Permanent and interim site leaders who take modular units from factory gate through cranage, M&E stitching, and handover—including BPSS and SC-cleared sites.',
    roles: [
      {
        title: 'Modular Site Manager & Senior Site Manager',
        scope:
          'Daily site logistics, podium and slab interfaces, module landing, and internal finishing from mobilisation to practical completion.',
        typicalPackage: '£60k–£85k · £350–£475/day',
      },
      {
        title: 'Project Manager (PM)',
        scope:
          'Programme delivery, subcontractor coordination, factory call-offs, and client reporting across live modular schemes.',
        typicalPackage: '£70k–£98k · £425–£550/day',
      },
      {
        title: 'Installation & Crane Manager',
        scope:
          'Appointed Person lift plans, abnormal-load haulage coordination, slinging teams, and safe multi-module craning sequences.',
        typicalPackage: '£68k–£95k · £400–£525/day',
      },
      {
        title: 'M&E Manager',
        scope:
          'Connecting pre-commissioned bathroom and utility pods with site plant rooms, vertical risers, testing, and commissioning.',
        typicalPackage: '£72k–£98k · £425–£550/day',
      },
      {
        title: 'Security-Cleared Site Manager (BPSS / SC)',
        scope:
          'Leading live custodial, defence, border, and critical infrastructure modular builds under strict vetting and airlock controls.',
        typicalPackage: '£70k–£95k · £425–£550/day',
      },
      {
        title: 'Modular Project Director',
        scope:
          'Portfolio leadership across residential, healthcare, education, and commercial turnkey builds from early involvement to handover.',
        typicalPackage: '£115k–£160k + package',
      },
    ],
  },
  {
    id: 'dfma',
    label: 'Design, DfMA & Planning',
    summary:
      'Technical specialists who lock manufacturing tolerances, BIM models, and Asta/P6 schedules before steel or timber enters the line.',
    roles: [
      {
        title: 'Design Manager',
        scope:
          'Coordinating architects, structural engineers, and in-house CAD teams to freeze manufacturing information ahead of production.',
        typicalPackage: '£70k–£95k · £425–£525/day',
      },
      {
        title: 'Project Planner (Asta / P6)',
        scope:
          'Building integrated tender, factory slot, haulage, cranage, and site-fit programmes balanced against plant capacity.',
        typicalPackage: '£75k–£105k · £450–£575/day',
      },
      {
        title: 'Head of DfMA',
        scope:
          'Standardising kit-of-parts product platforms, reducing part counts, and enforcing RIBA Stage 3–4 design-freeze gates.',
        typicalPackage: '£110k–£150k + bonus',
      },
      {
        title: 'BIM / Revit Lead',
        scope:
          'Running automated Revit, Tekla, and Vertex BD models that drive direct CNC machine files, BOM accuracy, and clash-free MEP.',
        typicalPackage: '£68k–£98k + benefits',
      },
      {
        title: 'Structural & Façade Engineer',
        scope:
          'Designing multi-storey volumetric stacking, diaphragm action, crane lifting lugs, and factory-fitted rainscreen facades.',
        typicalPackage: '£75k–£110k + benefits',
      },
      {
        title: 'R&D Certification Manager',
        scope:
          'Managing full-scale fire, acoustic, and structural testing to maintain BOPAS, KIWA, BBA, and NHBC Accepts sign-off.',
        typicalPackage: '£80k–£115k + package',
      },
    ],
  },
  {
    id: 'manufacturing',
    label: 'Factory, Production & Logistics',
    summary:
      'Operations leaders who keep assembly bays moving on takt time, maintain golden-thread QA/QC, and orchestrate abnormal-load transport.',
    roles: [
      {
        title: 'Plant & Factory Director',
        scope:
          'Directing multi-line offsite facilities, leading 150–400 operatives, and hitting weekly module dispatch schedules.',
        typicalPackage: '£115k–£165k + bonus',
      },
      {
        title: 'Logistics Manager',
        scope:
          'Managing STGO abnormal-load permits, low-loader fleet scheduling, marshalling yards, and just-in-time hook-to-truck delivery.',
        typicalPackage: '£58k–£82k + package',
      },
      {
        title: 'Production & Shift Manager',
        scope:
          'Supervising framing, 1st/2nd fix MEP, drylining, and cladding stations to keep factory takt time consistent.',
        typicalPackage: '£55k–£78k + benefits',
      },
      {
        title: 'Lean / Continuous Improvement Lead',
        scope:
          'Removing station bottlenecks, reducing material handling waste, and embedding 5S discipline across the factory floor.',
        typicalPackage: '£70k–£100k + benefits',
      },
      {
        title: 'Supply Chain Head',
        scope:
          'Securing steel coil, structural timber, MEP pod, and finishes agreements aligned to rolling production schedules.',
        typicalPackage: '£85k–£130k + package',
      },
      {
        title: 'QA/QC Manager',
        scope:
          'Enforcing digital golden-thread bay inspections so modules leave the factory snag-free and Building Safety Act compliant.',
        typicalPackage: '£65k–£90k + benefits',
      },
    ],
  },
  {
    id: 'executive',
    label: 'Commercial, Contracts & Executive',
    summary:
      'From Contracts Managers and Senior QSs managing live site accounts to Commercial Directors and CEOs scaling national platforms.',
    roles: [
      {
        title: 'Contracts Manager',
        scope:
          'Overseeing multiple live modular sites simultaneously—managing PMs, Site Managers, client progress, commercial risk, and H&S.',
        typicalPackage: '£85k–£115k + car/bonus',
      },
      {
        title: 'Quantity Surveyor (QS & Senior QS)',
        scope:
          'Managing factory and site cost reporting, procurement packages, offsite vesting valuations, variations, and final accounts.',
        typicalPackage: '£60k–£92k · £375–£490/day',
      },
      {
        title: 'Commercial Director',
        scope:
          'Structuring offsite-aligned JCT/NEC contracts, factory vesting schedules, BOPAS bankability, and Tier-1 framework bids.',
        typicalPackage: '£140k–£205k + package',
      },
      {
        title: 'Managing Director',
        scope:
          'Full P&L accountability across manufacturing facilities, pipeline conversion, and institutional investor reporting.',
        typicalPackage: '£175k–£260k + equity',
      },
      {
        title: 'Chief Operating Officer',
        scope:
          'Synchronising factory throughput, engineering design freeze, supply chain resilience, and on-site cranage delivery.',
        typicalPackage: '£160k–£235k + bonus',
      },
      {
        title: 'M&A / Growth Director',
        scope:
          'Leading bolt-on acquisitions across framing, timber, and pod supply chains while securing public-sector and BTR frameworks.',
        typicalPackage: '£140k–£195k + carry',
      },
    ],
  },
];

export interface AdditionalRoleChip {
  title: string;
  verticalLabel: string;
}

export const ADDITIONAL_ROLES: AdditionalRoleChip[] = [
  { title: 'Crane Appointed Person', verticalLabel: 'Site Delivery & M&E' },
  { title: 'Finishing & Snagging Manager', verticalLabel: 'Site Delivery & M&E' },
  { title: 'Commissioning Manager', verticalLabel: 'Site Delivery & M&E' },
  { title: 'MEP Offsite Integration Lead', verticalLabel: 'Site Delivery & M&E' },
  { title: 'Modular Estimator', verticalLabel: 'Commercial, Contracts & Executive' },
  { title: 'Commercial Manager', verticalLabel: 'Commercial, Contracts & Executive' },
  { title: 'Pre-Construction Director', verticalLabel: 'Commercial, Contracts & Executive' },
  { title: 'Operations Director', verticalLabel: 'Commercial, Contracts & Executive' },
];

export interface MandateCaseItem {
  id: string;
  title: string;
  specLabel: string;
  imageSrc: string;
  imageAlt: string;
  outcome: string;
  placedRoles: string[];
  verticalLabel: string;
  briefSystem: ConstructionSystemOption;
}

export const MANDATE_TRACK_RECORD: MandateCaseItem[] = [
  {
    id: 'dfma-factory-leadership',
    title: 'Design, DfMA & Factory Leadership',
    specLabel: 'Category 1 volumetric · Glazed architectural platform',
    imageSrc: '/images/modular-hero-pavilion.jpg',
    imageAlt:
      'Completed glazed volumetric modular pavilion supported by placed Design, DfMA, and Factory leaders',
    outcome:
      'Assembled the technical and factory leadership team to lock RIBA Stage 3–4 design freeze and weekly output for a glazed volumetric platform.',
    placedRoles: ['Design Manager', 'Head of DfMA', 'Plant & Factory Director'],
    verticalLabel: 'Design, DfMA & Planning',
    briefSystem: 'Volumetric Steel',
  },
  {
    id: 'multi-storey-delivery-team',
    title: 'Multi-Storey Delivery, M&E & Commercial Team',
    specLabel: 'Stacked 3D steel modules · Integrated MEP plant',
    imageSrc: '/images/modular-two-storey-hq.jpg',
    imageAlt:
      'Two-storey stacked modular commercial headquarters delivered by placed PM, Site, M&E, and QS teams',
    outcome:
      'Mobilised a permanent and interim delivery team to install, stitch, and commission a stacked two-storey commercial HQ.',
    placedRoles: [
      'Project Manager (PM)',
      'Senior Site Manager',
      'M&E Manager',
      'Quantity Surveyor (QS)',
    ],
    verticalLabel: 'Site Delivery & M&E',
    briefSystem: 'Volumetric Steel',
  },
  {
    id: 'rapid-site-logistics-team',
    title: 'Rapid Site Installation & Logistics Mobilisation',
    specLabel: 'Rapid site installation · Live turnkey handover',
    imageSrc: '/images/modular-turnkey-site.jpg',
    imageAlt:
      'Completed turnkey modular site deployment delivered by placed Site, Installation, Logistics, and Contracts managers',
    outcome:
      'Delivered SMSTS and CPCS-qualified site and installation managers within 7 days for live turnkey commercial handovers.',
    placedRoles: [
      'Modular Site Manager',
      'Installation Manager',
      'Logistics Manager',
      'Contracts Manager',
    ],
    verticalLabel: 'Site Delivery & M&E',
    briefSystem: 'Volumetric Steel',
  },
];

export interface ExpertisePoint {
  title: string;
  summary: string;
}

export const EXPERTISE_POINTS: ExpertisePoint[] = [
  {
    title: 'Factory-floor & takt fluency',
    summary:
      'We separate genuine offsite production leaders—fluent in takt time, OEE, and station balancing—from traditional site supervisors.',
  },
  {
    title: 'Design freeze & BOPAS rigor',
    summary:
      'Every Design Manager, Planner, and Commercial Director is vetted for RIBA Stage 3–4 freeze discipline, BIM LOD 400, BOPAS, and NHBC Accepts.',
  },
  {
    title: 'Security-cleared & turnkey delivery',
    summary:
      'Immediate access to SMSTS, CPCS Appointed Person, and BPSS/SC-cleared Site, Installation, and M&E Managers across live UK estates.',
  },
];

export interface MethodologyStage {
  step: string;
  title: string;
  timeline: string;
  summary: string;
}

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Get Ready — Brief calibration',
    timeline: 'Days 1–3',
    summary:
      'Audit factory capacity, crane dates, security clearance needs (BPSS/SC), and exact technical scorecards before approaching the market.',
  },
  {
    step: '02',
    title: 'Get Set — Direct market mapping',
    timeline: 'Days 4–9',
    summary:
      'Confidential headhunting across Tier-1 volumetric, timber, LGS, and precision manufacturing competitors—engaging passive leaders directly.',
  },
  {
    step: '03',
    title: 'Technical vetting & shortlist',
    timeline: 'Days 10–14',
    summary:
      'Competency-scored shortlists delivered with verified throughput, accreditation, and turnkey delivery track records.',
  },
  {
    step: '04',
    title: 'Offer & 90-day retention',
    timeline: 'Offer–Day 90',
    summary:
      'Structured offer negotiation, counter-offer mitigation through notice periods, and 30/60/90-day post-start alignment checks.',
  },
];

export interface EstimatorOutput {
  searchModel: string;
  shortlistTimeline: string;
  vettingFocus: string;
}

export function calculateEstimatorResult(
  seniority: SeniorityOption,
  system: ConstructionSystemOption,
  urgency: UrgencyOption
): EstimatorOutput {
  const focusBySystem: Record<ConstructionSystemOption, string> = {
    'Volumetric Steel':
      'Multi-storey frame tolerances, automated jig throughput, NHBC Accepts compliance, and abnormal-load cranage interfaces.',
    'CLT & Timber':
      '5-axis CNC line balancing, moisture protection on site, closed-panel sequencing, and Eurocode 5 timber engineering.',
    'Panelised LGS':
      'Roll-forming OEE, Vertex BD/Tekla-to-machine automation, façade interface detailing, and rapid crane erection.',
    'MEP Pods':
      'Revit LOD 400 clash-free corridors, pre-commissioned factory testing bays, riser-to-pod stitching, and JIT call-off.',
  };

  let searchModel = 'Retained executive search';
  if (
    (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning') &&
    urgency === 'Project Mobilisation'
  ) {
    searchModel = 'Rapid mobilisation search (perm or interim)';
  } else if (
    seniority === 'Project & Site Mgmt' ||
    seniority === 'Design, QS & Planning'
  ) {
    searchModel = 'Dedicated modular technical sprint';
  } else if (urgency === 'Factory Scale-Up' && seniority !== 'C-Suite') {
    searchModel = 'Multi-hire factory scale-up campaign';
  } else if (urgency === 'Confidential Replacement') {
    searchModel = 'NDA-first confidential replacement';
  }

  let shortlistTimeline = '14 calendar days';
  if (seniority === 'C-Suite' && urgency === 'Confidential Replacement') {
    shortlistTimeline = '14–18 calendar days';
  } else if (
    urgency === 'Project Mobilisation' &&
    (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning')
  ) {
    shortlistTimeline = '5–10 calendar days';
  } else if (
    seniority === 'Project & Site Mgmt' ||
    seniority === 'Design, QS & Planning'
  ) {
    shortlistTimeline = '7–12 calendar days';
  } else if (urgency === 'Factory Scale-Up') {
    shortlistTimeline = '14 days first wave';
  }

  return {
    searchModel,
    shortlistTimeline,
    vettingFocus: focusBySystem[system],
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which modular construction roles and systems do you cover?',
    answer:
      'We cover every specialist role across Category 1 volumetric steel and timber, Category 2 panelised LGS, and MEP pods—from Modular Site Managers, Security-Cleared (BPSS/SC) Site Managers, Installation Managers, PMs, M&E Managers, Design Managers, QSs, Planners, and Logistics Managers to Plant Directors, Heads of DfMA, and C-Suite leadership.',
  },
  {
    question: 'Do you place both permanent staff and interim/contract specialists?',
    answer:
      'Yes. Retained searches cover permanent Directors, Heads of Function, and C-Suite executives, while our rapid mobilisation desk places permanent and day-rate interim Site Managers, Installation Managers, PMs, Planners, Design Managers, and QSs for live factory ramp-ups and site projects.',
  },
  {
    question: 'Why not run a public jobs board like generalist construction agencies?',
    answer:
      'The experienced modular talent pool is compact, and top Plant Directors, Heads of DfMA, and Site Managers rarely apply to adverts. Direct, partner-led headhunting protects client confidentiality and reaches proven offsite specialists who are not actively looking.',
  },
  {
    question: 'How do you handle competitor conflicts and confidential replacements?',
    answer:
      'Before outreach begins in Stage 01 (Get Ready), we agree explicit target exclusions and off-limits protection under mutual NDA so we never approach your own teams and never disclose your mandate prematurely.',
  },
];

export interface AboutPillar {
  title: string;
  detail: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: 'Worked inside offsite',
    detail: 'Hands-on experience alongside modular manufacturing and site teams.',
  },
  {
    title: 'Factory-to-site fluency',
    detail: 'We understand takt time, RIBA freeze gates, cranage, and handover.',
  },
  {
    title: 'Partner-led delivery',
    detail: 'Every brief is handled directly by a specialist—never handed off.',
  },
];

export interface CompanyValue {
  title: string;
  description: string;
}

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: 'Firsthand sector knowledge',
    description:
      'We speak the language of takt time, RIBA freeze gates, SMSTS site delivery, BOPAS, and cranage because we have worked alongside the teams delivering it.',
  },
  {
    title: 'Straight talking, zero volume',
    description:
      'We never flood inboxes with untargeted CVs. Every shortlist is calibrated, vetted, and backed by an honest view of the market.',
  },
  {
    title: 'Strict confidentiality',
    description:
      'In a tight-knit modular sector, discretion protects businesses and careers. Client briefs stay NDA-first and candidate profiles are never shared without explicit approval.',
  },
  {
    title: 'Long-term delivery over quick fills',
    description:
      'A placement only counts when the factory runs smoother or the site hands over cleanly. We stay involved through notice periods and the first 90 days.',
  },
];

