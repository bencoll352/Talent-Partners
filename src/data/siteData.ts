export type SpecialismId =
  | 'executive'
  | 'commercial-design'
  | 'modular-ops'
  | 'site-civils-mep';

export type SeniorityOption =
  | 'C-Suite'
  | 'Director'
  | 'Project & Site Mgmt'
  | 'Commercial, Design & Planning';

export type SectorOption =
  | 'Modular & Volumetric Offsite'
  | 'Main Contracting (Commercial / Residential)'
  | 'Civil Engineering & Infrastructure'
  | 'MEP & Building Services';

export type PlacementTypeOption =
  | 'Permanent'
  | 'Temporary / Contract'
  | 'Permanent & Temporary';

export type UrgencyOption =
  | 'Project Mobilisation'
  | 'Factory & Regional Scale-Up'
  | 'Confidential Replacement';

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Sectors & Specialisms', href: '#specialisms', id: 'specialisms' },
  { label: 'Exclusivity', href: '#exclusivity', id: 'exclusivity' },
  { label: 'Search Process', href: '#process', id: 'process' },
  { label: 'Scope Estimator', href: '#estimator', id: 'estimator' },
];

export const HERO_BULLETS: string[] = [
  'Permanent & Temporary / Contract Headhunting & Recruitment',
  'Two Dedicated Sector Specialisms: Modular & Offsite and Construction',
  'Exclusive One-Partner-Per-Sector Headhunting Guarantee',
];

export interface HeroBenchmark {
  value: string;
  title: string;
  detail: string;
}

export const HERO_BENCHMARKS: HeroBenchmark[] = [
  {
    value: '96%',
    title: '12-Month Placement Retention',
    detail: 'Audited across Permanent & Temporary C-Suite, Commercial & Site hires',
  },
  {
    value: '14-Day',
    title: 'Calibrated Shortlist Delivery',
    detail: 'Permanent headhunting dossiers in 14 days; temporary staff in 3–7 days',
  },
  {
    value: '1 Partner',
    title: 'Strict Sub-Sector Exclusivity',
    detail: 'We partner with only one organisation per sub-sector at any time',
  },
];

export interface AboutPillar {
  title: string;
  detail: string;
}

export const ABOUT_PILLARS: AboutPillar[] = [
  {
    title: 'Partner-Led Search Execution',
    detail:
      'Every mandate is researched, mapped, and delivered directly by a senior search partner—never handed off to junior resourcers.',
  },
  {
    title: 'Deep Built-Environment Network',
    detail:
      'Direct access to passive leaders across volumetric factories, Tier-1 and regional main contractors, civils, residential, and MEP.',
  },
  {
    title: 'Transparent Weekly Search Reporting',
    detail:
      'Live visibility into target company mapping, candidate feedback, market compensation shifts, and shortlist calibration.',
  },
];

export interface SearchPrinciple {
  eyebrow: string;
  title: string;
  description: string;
}

export const SEARCH_PRINCIPLES: SearchPrinciple[] = [
  {
    eyebrow: 'PRINCIPLE 02 — DIRECT HEADHUNTING',
    title: '100% Proactive Market Mapping',
    description:
      'We headhunt proven passive leaders directly from tier-one competitors rather than recycling active job-board CVs.',
  },
  {
    eyebrow: 'PRINCIPLE 03 — FULL-SPECTRUM REACH',
    title: 'Boardroom to Site Delivery',
    description:
      'One dedicated search partner covering C-Suite, Commercial, Pre-Construction, Manufacturing, and Site Operations.',
  },
];

export interface SectorSpecialismItem {
  id: 'modular' | 'construction';
  code: string;
  title: string;
  imageSrc: string;
  imageAlt: string;
  staffingBadge: string;
  summary: string;
  highlights: string[];
  defaultTab: SpecialismId;
  sectorOption: SectorOption;
  verticalLabel: string;
}

export const SECTOR_SPECIALISMS: SectorSpecialismItem[] = [
  {
    id: 'modular',
    code: 'SECTOR 01 // MODULAR & OFFSITE',
    title: 'Modular & Offsite Construction',
    imageSrc: '/images/modular-hero-pavilion.jpg',
    imageAlt:
      'Completed modular offsite building representing Talent Partners Modular & Offsite recruitment specialism',
    staffingBadge: 'Permanent & Temporary Staff',
    summary:
      'Headhunting and recruiting permanent executive, factory, design, and commercial leaders alongside temporary/contract site, installation, and commissioning talent for volumetric, panelised, and MMC manufacturers.',
    highlights: [
      'Volumetric, Panelised, Pod & MMC Manufacturers',
      'Permanent Executive, DfMA, Plant & Commercial Hires',
      'Temporary & Contract Modular Site, Crane & Installation Staff',
    ],
    defaultTab: 'modular-ops',
    sectorOption: 'Modular & Volumetric Offsite',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
  },
  {
    id: 'construction',
    code: 'SECTOR 02 // CONSTRUCTION',
    title: 'Construction & Civil Engineering',
    imageSrc: '/images/construction-site.webp',
    imageAlt:
      'Active multi-storey construction site with tower cranes representing Talent Partners Construction recruitment specialism',
    staffingBadge: 'Permanent & Temporary Staff',
    summary:
      'Headhunting and recruiting permanent leadership, commercial, and pre-construction teams alongside rapid temporary/contract site management, civils, and MEP staff across main contracting, residential, commercial, and infrastructure.',
    highlights: [
      'Main Contracting, Commercial, Residential, Civils & MEP',
      'Permanent Board, Commercial, QS, Estimating & Bid Leaders',
      'Temporary & Contract Site, Project, Contracts & MEP Managers',
    ],
    defaultTab: 'site-civils-mep',
    sectorOption: 'Main Contracting (Commercial / Residential)',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
];

export interface MandateCaseItem {
  id: string;
  code: string;
  title: string;
  placementType: string;
  summary: string;
  placedRoles: string[];
  verticalLabel: string;
  sector: SectorOption;
}

export const MANDATE_TRACK_RECORD: MandateCaseItem[] = [
  {
    id: 'modular-offsite-leadership',
    code: 'MANDATE-01 // MODULAR & OFFSITE',
    title: 'Board & Factory Leadership Search',
    placementType: 'Permanent Executive Search',
    summary:
      'Headhunting and placing permanent Managing Directors, Heads of DfMA, Plant Directors, and Commercial Leads for volumetric and panelised manufacturers scaling production capacity.',
    placedRoles: [
      'Managing Director',
      'Head of DfMA',
      'Plant Director',
      'Commercial Lead',
    ],
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
    sector: 'Modular & Volumetric Offsite',
  },
  {
    id: 'main-contracting-commercial',
    code: 'MANDATE-02 // MAIN CONTRACTING & BUILD',
    title: 'Commercial & Pre-Construction Teams',
    placementType: 'Permanent & Temporary Teams',
    summary:
      'Headhunting and recruiting permanent Commercial Directors alongside permanent and temporary Senior Quantity Surveyors, Estimators, and Bid Leads for regional and national main contractors.',
    placedRoles: [
      'Commercial Director',
      'Senior Quantity Surveyor',
      'Lead Estimator',
      'Bid Lead',
    ],
    verticalLabel: 'Commercial, Pre-Construction & Design',
    sector: 'Main Contracting (Commercial / Residential)',
  },
  {
    id: 'project-site-delivery',
    code: 'MANDATE-03 // PROJECT & SITE DELIVERY',
    title: 'Operations, Civils & MEP Leadership',
    placementType: 'Permanent & Temporary Delivery',
    summary:
      'Appointing permanent and contract Project Directors, Contracts Managers, Site Managers, and Building Services Leads delivering complex schemes on time and margin.',
    placedRoles: [
      'Project Director',
      'Contracts Manager',
      'Site Manager',
      'Building Services Lead',
    ],
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
    sector: 'Civil Engineering & Infrastructure',
  },
];

export interface RoleSpec {
  title: string;
  scope: string;
  typicalPackage: string;
}

export interface SpecialismVertical {
  id: SpecialismId;
  code: string;
  label: string;
  summary: string;
  roles: RoleSpec[];
}

export const SPECIALISM_TABS: SpecialismVertical[] = [
  {
    id: 'executive',
    code: 'VERT-01',
    label: 'Executive & Board Leadership',
    summary:
      'Retained boardroom and P&L appointments across PE-backed modular platforms, national and regional main contractors, residential developers, and specialist civils firms.',
    roles: [
      {
        title: 'Managing Director',
        scope:
          'Full P&L accountability across multi-line manufacturing facilities or regional contracting divisions, order-book conversion, and board reporting.',
        typicalPackage: '£175k–£260k + equity / LTIP',
      },
      {
        title: 'Chief Operating Officer',
        scope:
          'Synchronising factory throughput, engineering design freeze, regional build divisions, supply chain resilience, and delivery margins.',
        typicalPackage: '£160k–£235k + bonus',
      },
      {
        title: 'Commercial Director',
        scope:
          'Governing JCT/NEC contract risk, margin protection, offsite vesting schedules, framework bids, and balance-sheet cash flow.',
        typicalPackage: '£145k–£205k + package',
      },
      {
        title: 'Construction Director',
        scope:
          'Leading multi-site build portfolios across commercial, residential, healthcare, and public frameworks with complete operational control.',
        typicalPackage: '£135k–£185k + package',
      },
      {
        title: 'M&A / Growth Director',
        scope:
          'Executing strategic acquisitions, joint ventures, and public-sector or BTR framework expansion across construction and offsite groups.',
        typicalPackage: '£140k–£195k + carry',
      },
    ],
  },
  {
    id: 'commercial-design',
    code: 'VERT-02',
    label: 'Commercial, Pre-Construction & Design',
    summary:
      'Winning viable work and locking technical risk early across main contracting bids, commercial cost control, BIM coordination, and DfMA design freeze.',
    roles: [
      {
        title: 'Head of Commercial',
        scope:
          'Directing commercial teams across pre-contract pricing, procurement strategy, risk registers, valuations, and final account settlement.',
        typicalPackage: '£115k–£150k + package',
      },
      {
        title: 'Senior Quantity Surveyor',
        scope:
          'Managing subcontract procurement, CVRs, variations, offsite vesting certificates, and live project margin control—permanent or interim.',
        typicalPackage: '£70k–£95k · £400–£525/day',
      },
      {
        title: 'Estimator / Lead Estimator',
        scope:
          'First-principles tendering, supply-chain pricing, value engineering, and cost planning across new-build, refurbishment, and MMC schemes.',
        typicalPackage: '£75k–£110k + bonus',
      },
      {
        title: 'Bid Director',
        scope:
          'Leading win strategies, two-stage tender submissions, PQQ/framework responses, and client pitch leadership across Tier-1 and Tier-2 bids.',
        typicalPackage: '£110k–£145k + bonus',
      },
      {
        title: 'Head of DfMA',
        scope:
          'Owning standardised kit-of-parts architecture, reducing part counts, and enforcing RIBA Stage 3–4 design freeze before production.',
        typicalPackage: '£110k–£150k + bonus',
      },
      {
        title: 'BIM & Design Manager',
        scope:
          'Coordinating external consultants, Revit LOD 400 models, clash-free MEP routing, and manufacturing drawing release—permanent or interim.',
        typicalPackage: '£72k–£102k · £425–£550/day',
      },
    ],
  },
  {
    id: 'modular-ops',
    code: 'VERT-03',
    label: 'Modular, Offsite & Manufacturing Ops',
    summary:
      'Automotive-grade factory leadership, lean production, supply chain resilience, and accredited quality assurance for volumetric, panelised, and pod facilities.',
    roles: [
      {
        title: 'Plant & Factory Director',
        scope:
          'Directing 100,000–350,000 sq ft offsite facilities, leading multi-shift production teams, and hitting weekly module dispatch targets.',
        typicalPackage: '£115k–£165k + bonus',
      },
      {
        title: 'Lean / Continuous Improvement Lead',
        scope:
          'Balancing station takt times, raising OEE, removing shop-floor bottlenecks, and embedding 5S visual standards across assembly lines.',
        typicalPackage: '£70k–£100k + benefits',
      },
      {
        title: 'Supply Chain & Procurement Head',
        scope:
          'Securing frame-steel coil, structural timber, MEP pod, and subcontractor agreements aligned to rolling factory and site programmes.',
        typicalPackage: '£90k–£135k + package',
      },
      {
        title: 'QA/QC & Compliance Manager (BOPAS / NHBC)',
        scope:
          'Managing full-scale fire, acoustic, and factory-gate golden-thread inspections to uphold BOPAS, NHBC Accepts, and Building Safety Act compliance.',
        typicalPackage: '£70k–£100k + benefits',
      },
      {
        title: 'Logistics & Abnormal-Load Manager',
        scope:
          'Orchestrating STGO permits, low-loader fleet scheduling, marshalling yards, and just-in-time hook-to-truck modular delivery.',
        typicalPackage: '£60k–£85k + package',
      },
    ],
  },
  {
    id: 'site-civils-mep',
    code: 'VERT-04',
    label: 'Site Operations, Civils & MEP Delivery',
    summary:
      'Boots-on-the-ground project, contracts, civils, and building services leaders delivering modular installations, traditional build, and infrastructure on time and margin.',
    roles: [
      {
        title: 'Project Director',
        scope:
          'Leading flagship residential, commercial, healthcare, custodial, and infrastructure schemes from enabling works through practical completion.',
        typicalPackage: '£115k–£160k + package',
      },
      {
        title: 'Contracts Manager',
        scope:
          'Overseeing multiple live sites simultaneously—managing Project Managers, Site Managers, client progress meetings, commercial risk, and H&S.',
        typicalPackage: '£85k–£118k + car / bonus',
      },
      {
        title: 'Senior Site Manager (Perm / Interim / SC)',
        scope:
          'Running daily site operations, SMSTS compliance, podium/groundworks interfaces, cranage landing, or BPSS/SC-cleared secure estates.',
        typicalPackage: '£65k–£92k · £375–£500/day',
      },
      {
        title: 'Civils & Infrastructure Lead',
        scope:
          'Delivering groundworks, deep drainage, earthworks, utilities, bridges, and enabling packages across highways, rail, and energy schemes.',
        typicalPackage: '£80k–£120k · £450–£575/day',
      },
      {
        title: 'MEP / Building Services Project Manager',
        scope:
          'Managing mechanical, electrical, HVAC, plant rooms, vertical risers, prefabricated pods, and full commissioning to handover.',
        typicalPackage: '£75k–£105k · £425–£550/day',
      },
      {
        title: 'Installation & Crane Manager',
        scope:
          'Directing Appointed Person (CPCS) lift plans, slinging teams, and high-precision volumetric or precast structural installation.',
        typicalPackage: '£68k–£95k · £400–£525/day',
      },
    ],
  },
];

export interface AdditionalRoleChip {
  title: string;
  verticalLabel: string;
}

export const ADDITIONAL_ROLES: AdditionalRoleChip[] = [
  { title: 'Modular Site Manager', verticalLabel: 'Site Operations, Civils & MEP Delivery' },
  { title: 'Security-Cleared Site Manager (BPSS / SC)', verticalLabel: 'Site Operations, Civils & MEP Delivery' },
  { title: 'Project Planner (Asta / P6)', verticalLabel: 'Commercial, Pre-Construction & Design' },
  { title: 'Pre-Construction Director', verticalLabel: 'Commercial, Pre-Construction & Design' },
  { title: 'Production & Shift Manager', verticalLabel: 'Modular, Offsite & Manufacturing Ops' },
  { title: 'Commissioning Manager', verticalLabel: 'Site Operations, Civils & MEP Delivery' },
];

export interface ExpertisePoint {
  title: string;
  summary: string;
}

export const EXPERTISE_POINTS: ExpertisePoint[] = [
  {
    title: 'Factory-to-site offsite fluency',
    summary:
      'Generalist agencies confuse site supervisors with manufacturing leaders. We vet Plant Directors, Heads of DfMA, and Installation leads on takt time, OEE, and RIBA freeze gates.',
  },
  {
    title: 'Margin-critical commercial, QS & estimating',
    summary:
      'A mis-hired Commercial Director, Senior QS, or Estimator erodes margin long before handover. We benchmark candidates on live CVR accuracy, NEC/JCT risk, and cash-flow protection.',
  },
  {
    title: 'Complex site, civils & MEP operations',
    summary:
      'From SMSTS Senior Site Managers and BPSS/SC-cleared leads to Civils and MEP Project Managers, we place operational leaders who hold programme and margin under pressure.',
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
    title: 'Get Ready — Brief & off-limits calibration',
    timeline: 'Days 1–3',
    summary:
      'Agree target exclusions, site/factory requirements, commercial KPIs, and technical scorecards before approaching a single candidate.',
  },
  {
    step: '02',
    title: 'Get Set — Proactive market mapping',
    timeline: 'Days 4–9',
    summary:
      'Partner-led direct headhunting across Tier-1 and Tier-2 offsite, contracting, civils, and MEP competitors—reaching passive leaders.',
  },
  {
    step: '03',
    title: 'Technical vetting & shortlist',
    timeline: 'Days 10–14',
    summary:
      'Competency-scored dossiers delivered with verified margin, throughput, accreditation (BOPAS/NHBC), and site delivery track records.',
  },
  {
    step: '04',
    title: 'Offer control & 90-day retention',
    timeline: 'Offer–Day 90',
    summary:
      'Disciplined offer structuring, counter-offer mitigation through notice periods, and 30/60/90-day post-start alignment check-ins.',
  },
];

export interface EstimatorOutput {
  searchModel: string;
  shortlistTimeline: string;
  vettingFocus: string;
}

export function calculateEstimatorResult(
  seniority: SeniorityOption,
  sector: SectorOption,
  urgency: UrgencyOption,
  placementType: PlacementTypeOption = 'Permanent'
): EstimatorOutput {
  const focusBySector: Record<SectorOption, string> = {
    'Modular & Volumetric Offsite':
      'Factory takt/OEE fluency, RIBA Stage 3–4 design freeze, BOPAS / NHBC Accepts compliance, and abnormal-load crane sequencing.',
    'Main Contracting (Commercial / Residential)':
      'JCT/NEC margin protection, two-stage tender conversion, live CVR cost control, and multi-trade programme recovery.',
    'Civil Engineering & Infrastructure':
      'NEC4 commercial discipline, earthworks/enabling interface management, utility diversions, and tier-one framework compliance.',
    'MEP & Building Services':
      'HVAC, plant room and vertical riser coordination, pre-fabricated pod integration, NICEIC/Gas Safe sign-off, and commissioning.',
  };

  let searchModel = 'Retained permanent executive search';
  if (placementType === 'Temporary / Contract') {
    searchModel =
      urgency === 'Project Mobilisation'
        ? 'Rapid temporary & contract mobilisation'
        : 'Targeted temporary & interim desk';
  } else if (placementType === 'Permanent & Temporary') {
    searchModel =
      urgency === 'Factory & Regional Scale-Up'
        ? 'Blended perm & temp scale-up campaign'
        : 'Blended permanent & temporary search';
  } else if (
    (seniority === 'Project & Site Mgmt' ||
      seniority === 'Commercial, Design & Planning') &&
    urgency === 'Project Mobilisation'
  ) {
    searchModel = 'Rapid permanent mobilisation search';
  } else if (
    seniority === 'Project & Site Mgmt' ||
    seniority === 'Commercial, Design & Planning'
  ) {
    searchModel = 'Targeted permanent headhunting sprint';
  } else if (urgency === 'Factory & Regional Scale-Up' && seniority !== 'C-Suite') {
    searchModel = 'Multi-hire permanent scale-up campaign';
  } else if (urgency === 'Confidential Replacement') {
    searchModel = 'NDA-first confidential replacement';
  }

  let shortlistTimeline = '14 calendar days';
  if (placementType === 'Temporary / Contract') {
    shortlistTimeline =
      urgency === 'Project Mobilisation'
        ? '3–7 calendar days'
        : '5–10 calendar days';
  } else if (placementType === 'Permanent & Temporary') {
    shortlistTimeline = '5–14 calendar days (phased)';
  } else if (seniority === 'C-Suite' && urgency === 'Confidential Replacement') {
    shortlistTimeline = '14–18 calendar days';
  } else if (
    urgency === 'Project Mobilisation' &&
    (seniority === 'Project & Site Mgmt' ||
      seniority === 'Commercial, Design & Planning')
  ) {
    shortlistTimeline = '7–12 calendar days';
  } else if (
    seniority === 'Project & Site Mgmt' ||
    seniority === 'Commercial, Design & Planning'
  ) {
    shortlistTimeline = '10–14 calendar days';
  } else if (urgency === 'Factory & Regional Scale-Up') {
    shortlistTimeline = '14 days first wave';
  }

  return {
    searchModel,
    shortlistTimeline,
    vettingFocus: focusBySector[sector],
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you recruit across traditional construction as well as modular and offsite?',
    answer:
      'Yes. We operate two dedicated sector specialisms—Modular & Offsite Construction and Construction & Civil Engineering—placing permanent and temporary leadership, commercial, pre-construction, civils, MEP, and site delivery teams.',
  },
  {
    question: 'How does your "One Organisation Per Sector" exclusivity work?',
    answer:
      'At any given time, we partner exclusively with one organisation per sub-sector. Your off-limits list is strictly protected, competitor intelligence is never shared, and our partners never split focus between rival bids or recruitment programmes.',
  },
  {
    question: 'Do you headhunt and recruit both Permanent and Temporary staff?',
    answer:
      'Yes. We provide retained permanent executive headhunting for C-Suite, Directors, and Heads of Function alongside permanent and temporary/contract recruitment for Senior QSs, Estimators, Design Managers, Contracts Managers, Site Managers (including BPSS/SC), and MEP leads.',
  },
  {
    question: 'Why not advertise roles on public job boards?',
    answer:
      'High-performing Directors, Commercial leads, and Site Managers rarely apply to adverts. Proactive market mapping and confidential direct headhunting protect your business plans and reach passive leaders you cannot access through agencies.',
  },
];

export interface DeliverableItem {
  title: string;
  description: string;
}

export interface StrategicPillarItem {
  id: string;
  code: string;
  title: string;
  description: string;
  bullets: string[];
  searchModelLabel: string;
  deliverables: DeliverableItem[];
}

export const STRATEGIC_PILLARS: StrategicPillarItem[] = [
  {
    id: 'headhunters',
    code: 'PILLAR 01',
    title: 'HEADHUNTERS',
    description:
      'Our flagship executive and technical headhunting service. We identify and secure passive C-Suite, DfMA, Commercial, and Factory/Site leaders currently delivering results for direct competitors.',
    bullets: [
      'Confidential direct outreach',
      'Passive talent mapping',
      'Technical & commercial vetting',
      'Absolute discretion protocols',
    ],
    searchModelLabel: 'Retained Executive Headhunting',
    deliverables: [
      {
        title: 'COMPETITOR TARGET MAPPING',
        description:
          'Primary-research org charts across Tier-1 and Tier-2 modular manufacturers, main contractors, and civils groups before outreach begins.',
      },
      {
        title: 'NDA-FIRST CONFIDENTIAL APPROACH',
        description:
          'Discreet partner-to-candidate outreach protecting replacement mandates, M&A expansions, and senior career confidentiality.',
      },
      {
        title: 'EVIDENCE-SCORED SHORTLIST DOSSIERS',
        description:
          'Every shortlisted leader is benchmarked on live P&L margin, factory OEE, RIBA freeze rigor, or turnkey site delivery.',
      },
      {
        title: 'OFFER & 90-DAY RETENTION CONTROL',
        description:
          'Structured package negotiation, counter-offer mitigation through notice periods, and 30/60/90-day post-start check-ins.',
      },
    ],
  },
  {
    id: 'strategic-recruitment',
    code: 'PILLAR 02',
    title: 'STRATEGIC RECRUITMENT',
    description:
      'Co-designed permanent and temporary recruitment strategies across regional build divisions and offsite hubs—covering Site Managers, Senior QSs, Estimators, Design Managers, and Planners.',
    bullets: [
      'Regional competitor mapping',
      'Permanent & temporary staff',
      'Co-designed hiring brief',
      'Role-specific competency vetting',
    ],
    searchModelLabel: 'Strategic Permanent & Temporary Search',
    deliverables: [
      {
        title: 'CO-DESIGNED SEARCH CALIBRATION',
        description:
          'Aligning hiring managers on realistic market packages, day rates, and essential tickets (SMSTS, CPCS, BPSS/SC) on day one.',
      },
      {
        title: 'PERMANENT & TEMPORARY MOBILISATION',
        description:
          'Rapid access to pre-vetted Site Managers, Installation leads, Planners, and Quantity Surveyors for both permanent and contract assignments.',
      },
      {
        title: 'PRE-INTERVIEW TECHNICAL SCREENING',
        description:
          'Structured vetting across Asta/P6 logic, BIM LOD 400 fluency, JCT/NEC valuations, and offsite cranage experience.',
      },
      {
        title: 'WEEKLY MARKET FEEDBACK',
        description:
          'Transparent weekly reporting on response rates, competitor compensation shifts, and active candidate pipeline progress.',
      },
    ],
  },
  {
    id: 'growth-partnerships',
    code: 'PILLAR 03',
    title: 'GROWTH PARTNERSHIPS (RPO)',
    description:
      'Embedded multi-hire recruitment partnerships for modular factory scale-ups, regional contracting launches, and major framework mobilisations—operating as an extension of your leadership team.',
    bullets: [
      'End-to-end factory & site RPO',
      'Project mobilisation spike support',
      'Multi-role cohort sourcing',
      'Onboarding & 90-day retention',
    ],
    searchModelLabel: 'Embedded Multi-Hire Partnership (RPO)',
    deliverables: [
      {
        title: 'PHASED WORKFORCE SEQUENCING',
        description:
          'Mapping hiring waves directly to factory shift ramp-ups, RIBA design gates, and upcoming site crane installation dates.',
      },
      {
        title: 'CROSS-DISCIPLINE COHORT HIRING',
        description:
          'Simultaneous delivery across Production, QA/QC, Design, Estimating, Commercial, and Site Management teams.',
      },
      {
        title: 'DEDICATED SECTOR RESEARCH POD',
        description:
          'Ongoing talent pipelining across your target regions under a single written exclusivity and off-limits agreement.',
      },
      {
        title: 'GOVERNANCE & RETENTION TRACKING',
        description:
          'Standardised interview scorecards, offer conversion analytics, and structured 90-day onboarding alignment.',
      },
    ],
  },
];

export interface StrategicDifferenceItem {
  title: string;
  description: string;
}

export const STRATEGIC_DIFFERENCES: StrategicDifferenceItem[] = [
  {
    title: 'HEADHUNTING & PASSIVE CANDIDATES',
    description:
      'We combine direct headhunting with proactive passive talent mapping under absolute discretion—targeting proven high-performers who never apply to job boards.',
  },
  {
    title: 'CONSTRUCTION & OFFSITE LITERACY',
    description:
      'Our consultants bring deep operational fluency across factory takt times, DfMA design freeze, JCT/NEC commercial risk, civils, MEP, and live site delivery.',
  },
  {
    title: 'SECTOR EXCLUSIVITY GUARANTEE',
    description:
      'We operate a strict one-organisation-per-sector policy. When you retain Talent Partners, your direct competitors are blocked out across your agreed scope.',
  },
  {
    title: 'TAILORED TO YOUR BRIEF',
    description:
      'No two mandates are identical. We audit your factory throughput, project pipeline, and leadership culture up front so every introduction is purposeful.',
  },
];

export const KEY_DELIVERABLES: DeliverableItem[] = [
  {
    title: 'CONFIDENTIAL DIRECT OUTREACH',
    description:
      'Partner-led headhunting into named Tier-1 and regional competitors without alerting the wider market to your hiring plans.',
  },
  {
    title: 'PASSIVE TALENT MAPPING',
    description:
      'Exhaustive primary research identifying high-performing leaders who are delivering results today and unavailable via agencies.',
  },
  {
    title: 'REPUTATION-LED SHORTLISTING',
    description:
      'Calibrated 3–5 person shortlists backed by verified project, commercial margin, and factory throughput track records.',
  },
  {
    title: 'TECHNICAL & SECTOR VETTING',
    description:
      'Role-specific assessment across BOPAS/NHBC compliance, BIM/DfMA workflows, JCT/NEC controls, and BPSS/SC site readiness.',
  },
];

export interface CompanyValueItem {
  title: string;
  description: string;
}

export const COMPANY_VALUES: CompanyValueItem[] = [
  {
    title: 'INTEGRITY',
    description:
      'Honest market counsel, transparent fee structures, and strict off-limits ethics on every search.',
  },
  {
    title: 'PARTNERSHIPS',
    description:
      'Long-term exclusivity with modular and construction leaders—never transactional CV broking.',
  },
  {
    title: 'EXCELLENCE',
    description:
      '96% 12-month placement retention driven by rigorous technical and commercial vetting.',
  },
  {
    title: 'INNOVATION',
    description:
      'Modern market-mapping workflows paired with firsthand built-environment search judgement.',
  },
  {
    title: 'SECTOR GRIT',
    description:
      'Built by specialists who know factory bays, commercial reviews, and live site pressures.',
  },
];

export interface OperationalImpactItem {
  title: string;
  metric: string;
  description: string;
}

export const OPERATIONAL_IMPACT_ITEMS: OperationalImpactItem[] = [
  {
    title: 'ACCELERATED HIRING',
    metric: '14-DAY SHORTLISTS',
    description:
      'Secure critical leadership, commercial, and site delivery talent before factory slots or crane dates slip.',
  },
  {
    title: 'PRECISION HIRES',
    metric: '96% 12-MONTH RETENTION',
    description:
      'Technical and commercial vetting ensures candidates align with factory OEE, margin targets, and site realities.',
  },
  {
    title: 'OPERATIONAL ROI',
    metric: 'LOWER COST OF MIS-HIRE',
    description:
      'Prevent costly programme delays, rework, and replacement fees through right-first-time executive headhunting.',
  },
  {
    title: 'BALANCED TEAMS',
    metric: 'FACTORY-TO-SITE FIT',
    description:
      'Unite automotive-grade lean discipline with construction commercial literacy across plant and site teams.',
  },
  {
    title: 'SCALABILITY',
    metric: 'PERMANENT & TEMPORARY',
    description:
      'Agile headhunting and recruitment supporting permanent board hires, regional expansions, and rapid temporary site mobilisations.',
  },
  {
    title: 'SECTOR INTEL',
    metric: 'REAL-TIME MARKET MAPPING',
    description:
      'Live intelligence on competitor leadership moves, regional day rates, and scarce DfMA/commercial talent pools.',
  },
];

