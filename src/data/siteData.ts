export type PageRoute =
  | '/'
  | '/modular-recruitment'
  | '/construction-recruitment'
  | '/about'
  | '/contact';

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
  path: PageRoute;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Modular Recruitment', path: '/modular-recruitment' },
  { label: 'Construction Recruitment', path: '/construction-recruitment' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

export const PRACTICE_VERTICAL_OPTIONS: string[] = [
  'Executive & Board Leadership',
  'Commercial, Pre-Construction & Design',
  'Modular, Offsite & Manufacturing Ops',
  'Site Operations, Civils & MEP Delivery',
];

export const HERO_BULLETS: string[] = [
  'Permanent & Temporary / Contract Headhunting & Recruitment',
  'Two Dedicated Sector Practices: Modular & Construction',
  'Exclusive One-Partner-Per-Sector Headhunting Guarantee',
];

export interface HeroBenchmark {
  value: string;
  title: string;
  detail: string;
}

export const HERO_BENCHMARKS: HeroBenchmark[] = [
  {
    value: '1 Partner',
    title: 'Strict Sub-Sector Exclusivity',
    detail: 'We partner with only one organisation per sub-sector at any time',
  },
];

export interface SectorOverviewItem {
  id: 'modular' | 'construction';
  code: string;
  title: string;
  route: '/modular-recruitment' | '/construction-recruitment';
  ctaLabel: string;
  imageSrc: string;
  imageAlt: string;
  staffingBadge: string;
  summary: string;
  highlights: string[];
}

export const SECTOR_SPECIALISMS: SectorOverviewItem[] = [
  {
    id: 'modular',
    code: 'PRACTICE 01 // MODULAR RECRUITMENT',
    title: 'Modular & Offsite Construction',
    route: '/modular-recruitment',
    ctaLabel: 'Explore Modular Recruitment',
    imageSrc: '/images/modular-hero-pavilion.jpg',
    imageAlt:
      'Completed modular offsite building representing Talent Partners Modular Recruitment practice',
    staffingBadge: 'Permanent & Temporary Staff',
    summary:
      'Dedicated headhunting and recruitment across volumetric, panelised, pod, and MMC manufacturing—connecting factories and installers with permanent leaders and rapid temporary site specialists.',
    highlights: [
      'Volumetric (Cat 1), Panelised (Cat 2) & MEP Pods',
      'Permanent Board, DfMA, Plant & Commercial Leaders',
      'Temporary & Contract Modular Site & Installation Staff',
    ],
  },
  {
    id: 'construction',
    code: 'PRACTICE 02 // CONSTRUCTION RECRUITMENT',
    title: 'Construction & Civil Engineering',
    route: '/construction-recruitment',
    ctaLabel: 'Explore Construction Recruitment',
    imageSrc: '/images/construction-site.webp',
    imageAlt:
      'Active multi-storey construction site with tower cranes representing Talent Partners Construction Recruitment practice',
    staffingBadge: 'Permanent & Temporary Staff',
    summary:
      'Specialist executive search and rapid delivery across Main Contracting, Commercial, Residential, Civils, and MEP—supplying permanent leadership teams and proven temporary site cover.',
    highlights: [
      'Main Contracting, Commercial, Residential, Civils & MEP',
      'Permanent Directors, Senior QS, Estimating & Bid Leads',
      'Temporary & Contract Site, Project & Contracts Managers',
    ],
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
      'One dedicated search partner covering C-Suite, Commercial, Pre-Construction, Manufacturing, and Site Operations—permanent and temporary.',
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

export interface ExpertisePoint {
  title: string;
  summary: string;
}

export const MODULAR_ADVANTAGES: ExpertisePoint[] = [
  {
    title: 'Factory takt, OEE & line fluency',
    summary:
      'Generalist agencies confuse traditional site supervisors with factory operations leaders. We vet Plant Directors, Production Managers, and Lean Leads on takt time, multi-shift throughput, and line bottlenecks.',
  },
  {
    title: 'DfMA design freeze & BOPAS / NHBC rigour',
    summary:
      'Late design changes kill offsite margin. We source Heads of DfMA, BIM Managers, and QA/QC specialists fluent in RIBA Stage 3–4 freeze gates, Revit LOD 400, BOPAS, and NHBC Accepts.',
  },
  {
    title: 'Permanent factory scale + temporary crane installation',
    summary:
      'From retained permanent Plant and Commercial Directors to rapid temporary STGO Logistics Leads, AP Crane Supervisors, and Modular Site Managers—we connect factory dispatch to safe site handover.',
  },
];

export const CONSTRUCTION_ADVANTAGES: ExpertisePoint[] = [
  {
    title: 'Margin-critical commercial, QS & estimating',
    summary:
      'One poor commercial hire erodes project margin long before final account. We benchmark Commercial Directors, Senior QSs, and Estimators on live CVR grip, two-stage tender conversion, and JCT/NEC risk.',
  },
  {
    title: 'Complex live site, civils & MEP delivery',
    summary:
      'Whether managing high-rise residential cores, commercial fit-outs, heavy civil enabling works, or plant room commissioning, we headhunt leaders who hold programme and safety standards under pressure.',
  },
  {
    title: 'Permanent leadership + rapid temporary cover',
    summary:
      'Retained direct headhunting for permanent Board, Contracts, and Project Directors alongside 3–7 day mobilisation for vetted temporary Site Managers (SMSTS / BPSS / SC), Planners, and QSs.',
  },
];

export interface SectorDetailCard {
  code: string;
  title: string;
  description: string;
}

export const MODULAR_SUBSECTORS: SectorDetailCard[] = [
  {
    code: 'CAT 01',
    title: 'Volumetric Offsite Manufacturing',
    description:
      'Factory-finished steel and timber modular units for healthcare, education, BTR, hotel, defence, and custodial estates.',
  },
  {
    code: 'CAT 02',
    title: 'Panelised, LGSF & Timber Frame',
    description:
      '2D open and closed-panel wall cassettes, light-gauge steel frame, and CLT systems engineered for rapid weather-tight erection.',
  },
  {
    code: 'PODS & MEP',
    title: 'Prefabricated Pods & Plant Skids',
    description:
      'High-volume bathroom pods, utility cupboards, energy centres, and modular MEP corridor distribution assemblies.',
  },
  {
    code: 'TURNKEY',
    title: 'Podium, Enabling & Site Installation',
    description:
      'Seamless site interfaces linking groundworks, heavy crane lift plans (CPCS AP), structural stitching, and commissioning.',
  },
];

export const CONSTRUCTION_MARKETS: SectorDetailCard[] = [
  {
    code: 'BUILD',
    title: 'Tier-1 & Regional Main Contracting',
    description:
      'Design & Build and two-stage tender schemes across commercial offices, schools, hospitals, logistics sheds, and public frameworks.',
  },
  {
    code: 'RESIDENTIAL',
    title: 'Residential, BTR & Mixed-Use',
    description:
      'Volume housebuilding, high-rise Build-to-Rent schemes, student accommodation, and regeneration developments.',
  },
  {
    code: 'CIVILS',
    title: 'Civil Engineering & Infrastructure',
    description:
      'Groundworks, deep drainage, highways, rail, water/utilities, energy substations, and heavy enabling packages under NEC4.',
  },
  {
    code: 'MEP',
    title: 'MEP & Building Services',
    description:
      'Design, installation, and commissioning of HVAC, chillers, HV/LV electrical infrastructure, fire life-safety, and BMS.',
  },
];

export interface SectorRoleCard {
  title: string;
  placementBadge: string;
  scope: string;
  typicalPackage: string;
  verticalLabel: string;
}

export const MODULAR_ROLES: SectorRoleCard[] = [
  {
    title: 'Managing Director / COO (Offsite)',
    placementBadge: 'Permanent',
    scope:
      'Full P&L across automated manufacturing lines, order-book conversion, capex planning, and investor/board reporting.',
    typicalPackage: '£165k–£250k + equity / LTIP',
    verticalLabel: 'Executive & Board Leadership',
  },
  {
    title: 'Plant & Factory Operations Director',
    placementBadge: 'Permanent',
    scope:
      'Directing 100,000–350,000 sq ft assembly plants, shift structures, lean/5S culture, and weekly bay output.',
    typicalPackage: '£115k–£165k + bonus',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
  },
  {
    title: 'Head of DfMA & Technical Engineering',
    placementBadge: 'Permanent',
    scope:
      'Owning standardised kit-of-parts product platforms, Revit LOD 400 release, and strict RIBA Stage 3–4 freeze gates.',
    typicalPackage: '£110k–£150k + package',
    verticalLabel: 'Commercial, Pre-Construction & Design',
  },
  {
    title: 'Commercial Director / Offsite Lead QS',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Structuring JCT/NEC offsite vesting schedules, stage payments, factory-to-site cost recovery, and commercial margin.',
    typicalPackage: '£95k–£185k · £425–£575/day',
    verticalLabel: 'Commercial, Pre-Construction & Design',
  },
  {
    title: 'QA/QC & Accreditation Manager (BOPAS / NHBC)',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Governing fire, acoustic, structural Sign-off, factory-gate golden-thread records, and Building Safety Act compliance.',
    typicalPackage: '£70k–£100k · £375–£475/day',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
  },
  {
    title: 'Lean / Continuous Improvement Manager',
    placementBadge: 'Permanent',
    scope:
      'Balancing assembly station takt times, raising OEE, reducing rework hours, and standardising factory workflows.',
    typicalPackage: '£68k–£95k + benefits',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
  },
  {
    title: 'Modular Site & Installation Manager',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Running podium readiness, CPCS AP crane lifts, module landing tolerances, weatherproofing, and M&E hook-up to handover.',
    typicalPackage: '£65k–£92k · £375–£500/day',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
  {
    title: 'Logistics & STGO Transport Manager',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Orchestrating abnormal-load police notifications, low-loader sequencing, marshalling yards, and JIT hook-to-truck flow.',
    typicalPackage: '£60k–£85k · £350–£450/day',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
  },
];

export const CONSTRUCTION_ROLES: SectorRoleCard[] = [
  {
    title: 'Construction Director / Operations Director',
    placementBadge: 'Permanent',
    scope:
      'Multi-site operational accountability across commercial, residential, education, healthcare, or framework programmes.',
    typicalPackage: '£135k–£195k + car & LTIP',
    verticalLabel: 'Executive & Board Leadership',
  },
  {
    title: 'Commercial Director / Head of Commercial',
    placementBadge: 'Permanent',
    scope:
      'Governing regional P&L, procurement strategies, risk registers, subcontract disputes, and cash-flow protection.',
    typicalPackage: '£120k–£190k + package',
    verticalLabel: 'Commercial, Pre-Construction & Design',
  },
  {
    title: 'Senior Quantity Surveyor',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Managing subcontract packages, monthly CVRs, variations, interim valuations, and final accounts on live projects.',
    typicalPackage: '£70k–£95k · £400–£525/day',
    verticalLabel: 'Commercial, Pre-Construction & Design',
  },
  {
    title: 'Pre-Construction Director & Lead Estimators',
    placementBadge: 'Permanent & Temporary',
    scope:
      'First-principles cost planning, value engineering, supply-chain pricing, and two-stage tender conversion.',
    typicalPackage: '£80k–£145k · £450–£600/day',
    verticalLabel: 'Commercial, Pre-Construction & Design',
  },
  {
    title: 'Project Director / Senior Project Manager',
    placementBadge: 'Permanent & Temporary',
    scope:
      'End-to-end delivery of complex schemes (£15m–£150m+) from enabling works and piling through practical completion.',
    typicalPackage: '£90k–£155k · £450–£575/day',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
  {
    title: 'Contracts Manager',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Managing multi-site portfolios, mentoring Site Managers, leading client progress reviews, and protecting programme margin.',
    typicalPackage: '£85k–£118k · £425–£525/day',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
  {
    title: 'Senior Site Manager (SMSTS / BPSS / SC)',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Day-to-day site supervision, trade coordination, quality snagging, and security-cleared public/defence estates.',
    typicalPackage: '£65k–£90k · £350–£475/day',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
  {
    title: 'MEP & Civils Delivery Managers',
    placementBadge: 'Permanent & Temporary',
    scope:
      'Directing groundworks, earthworks, utilities, or mechanical & electrical building services commissioning.',
    typicalPackage: '£75k–£115k · £425–£560/day',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
  },
];

export interface RoleMatrixCard {
  code: string;
  title: string;
  roles: string[];
  focusTag: string;
  verticalLabel: string;
  placementType: PlacementTypeOption;
}

export const MODULAR_ROLES_MATRIX: RoleMatrixCard[] = [
  {
    code: 'BOARD & COMMERCIAL',
    title: 'Executive & Commercial Leadership',
    roles: [
      'Managing Directors & COOs',
      'Commercial Directors',
      'M&A & Growth Leads',
      'Framework & Pre-Con Directors',
    ],
    focusTag: 'Permanent Search · Vesting & Cash-Flow',
    verticalLabel: 'Executive & Board Leadership',
    placementType: 'Permanent',
  },
  {
    code: 'DFMA & TECHNICAL',
    title: 'DfMA, Design & Digital Engineering',
    roles: [
      'Heads of DfMA',
      'BIM & Revit Managers',
      'Structural & Façade Engineers',
      'R&D & Certification Leads',
    ],
    focusTag: 'Revit LOD 400 · BOPAS / BBA',
    verticalLabel: 'Commercial, Pre-Construction & Design',
    placementType: 'Permanent & Temporary',
  },
  {
    code: 'FACTORY FLOOR',
    title: 'Manufacturing, Lean & Supply Chain',
    roles: [
      'Plant & Factory Directors',
      'Production Managers',
      'Lean / CI Leads',
      'Supply Chain Heads & QA/QC',
    ],
    focusTag: 'OEE & Takt Flow',
    verticalLabel: 'Modular, Offsite & Manufacturing Ops',
    placementType: 'Permanent',
  },
  {
    code: 'SITE & INSTALLATION',
    title: 'Temporary & Contract Site Delivery',
    roles: [
      'CPCS Appointed Persons',
      'Crane Supervisors',
      'Modular Site Managers (SMSTS)',
      'STGO Logistics & MEP Commissioning',
    ],
    focusTag: '3–7 Day Mobilisation',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
    placementType: 'Temporary / Contract',
  },
];

export const CONSTRUCTION_ROLES_MATRIX: RoleMatrixCard[] = [
  {
    code: 'BOARD & OPERATIONS',
    title: 'Board, Regional & Operations Leadership',
    roles: [
      'Managing Directors',
      'Operations Directors',
      'Construction Directors',
      'Public & Framework Leads',
    ],
    focusTag: 'Permanent Search · Regional P&L',
    verticalLabel: 'Executive & Board Leadership',
    placementType: 'Permanent',
  },
  {
    code: 'COMMERCIAL & QS',
    title: 'Commercial, Surveying & Procurement',
    roles: [
      'Commercial Directors',
      'Managing Quantity Surveyors',
      'Senior / Project QSs',
      'Procurement & Buying Leads',
    ],
    focusTag: 'Perm & Freelance · JCT/NEC4',
    verticalLabel: 'Commercial, Pre-Construction & Design',
    placementType: 'Permanent & Temporary',
  },
  {
    code: 'PRE-CON & DESIGN',
    title: 'Pre-Construction, Estimating & Technical',
    roles: [
      'Pre-Construction Directors',
      'Chief & Senior Estimators',
      'Bid Managers',
      'Design Managers',
    ],
    focusTag: 'Two-Stage PCSA · BSA Gateway 2/3',
    verticalLabel: 'Commercial, Pre-Construction & Design',
    placementType: 'Permanent & Temporary',
  },
  {
    code: 'SITE & MEP COVER',
    title: 'Temporary & Contract Site, Civils & MEP',
    roles: [
      'Contracts Managers',
      'Senior Site Managers (SMSTS / Black Card)',
      'Civils Agents & Sub-Agents',
      'MEP Project & Commissioning Managers',
    ],
    focusTag: '3–7 Day Site Cover',
    verticalLabel: 'Site Operations, Civils & MEP Delivery',
    placementType: 'Temporary / Contract',
  },
];

export interface SectorScenarioCard {
  step: string;
  title: string;
  summary: string;
}

export const MODULAR_INFLECTION_POINTS: SectorScenarioCard[] = [
  {
    step: '01',
    title: 'Scaling from Single-Line Output to Multi-Shift Capacity',
    summary:
      'Appointing automotive-grade Plant Directors, Production Managers, and Lean Leads who double weekly bay throughput without sacrificing golden-thread QA/QC.',
  },
  {
    step: '02',
    title: 'De-Risking Fixed-Price Contracts & Lender Sign-Off',
    summary:
      'Headhunting Heads of DfMA, BOPAS/BBA Certification Managers, and Commercial Directors who lock RIBA Stage 4 freeze early and protect offsite vesting cash flow.',
  },
  {
    step: '03',
    title: 'Transitioning from Supply-Only to Principal Contractor',
    summary:
      'Recruiting permanent Project Directors and rapid temporary CPCS Appointed Persons, Crane Supervisors, and Modular Site Managers to control groundworks-to-handover interfaces.',
  },
];

export const CONSTRUCTION_BOTTLENECKS: SectorScenarioCard[] = [
  {
    step: '01',
    title: 'Strengthening Pre-Construction to Win Higher-Margin Tenders',
    summary:
      'Securing proven Chief Estimators, Bid Managers, Design Managers, and Pre-Construction Directors fluent in two-stage PCSA conversions, BSA Gateway 2/3 compliance, and value engineering.',
  },
  {
    step: '02',
    title: 'Plugging Commercial & Contractual Gaps Mid-Programme',
    summary:
      'Deploying Managing QSs, Senior QSs, and Procurement Leads—permanent or freelance—with tight CVR grip across JCT Design & Build and NEC4 Target Cost contracts.',
  },
  {
    step: '03',
    title: 'Immediate Temporary Leadership for Critical Programme Phases',
    summary:
      'Mobilising vetted Contracts Managers, SMSTS/Black Card Site Managers, Civils Agents, and MEP Commissioning Managers within 3–7 days to protect practical completion.',
  },
];

export interface MethodologyStage {
  step: string;
  title: string;
  timeline: string;
  summary: string;
}

export const MODULAR_METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Get Ready — Factory & site brief calibration',
    timeline: 'Days 1–3',
    summary:
      'Agree target exclusions, permanent or temporary scope, bay throughput targets, DfMA freeze gates, and technical scorecards before approaching a single candidate.',
  },
  {
    step: '02',
    title: 'Get Set — Offsite & MMC market mapping',
    timeline: 'Days 4–9',
    summary:
      'Partner-led direct headhunting across Tier-1 and Tier-2 volumetric, panelised, pod, and specialist installation competitors—reaching passive factory and site leaders.',
  },
  {
    step: '03',
    title: 'Technical vetting & shortlist',
    timeline: 'Days 10–14',
    summary:
      'Competency-scored dossiers delivered with verified OEE gains, Revit LOD 400 fluency, BOPAS/NHBC/CPCS AP accreditation, and turnkey landing track records.',
  },
  {
    step: '04',
    title: 'Offer control & 90-day retention',
    timeline: 'Offer–Day 90',
    summary:
      'Disciplined offer structuring, counter-offer mitigation through notice periods, and 30/60/90-day post-start alignment check-ins.',
  },
];

export const CONSTRUCTION_METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    title: 'Get Ready — Brief & off-limits calibration',
    timeline: 'Days 1–3',
    summary:
      'Agree target exclusions, permanent or freelance scope, JCT/NEC4 contract exposure, regional patch boundaries, and technical scorecards before approaching a single candidate.',
  },
  {
    step: '02',
    title: 'Get Set — Regional contractor mapping',
    timeline: 'Days 4–9',
    summary:
      'Partner-led direct headhunting across Tier-1 and regional main contractors, residential developers, civil engineering, and MEP specialists—reaching passive leaders.',
  },
  {
    step: '03',
    title: 'Technical vetting & shortlist',
    timeline: 'Days 10–14',
    summary:
      'Competency-scored dossiers delivered with verified CVR margin protection, programme recovery, and chartered/site accreditation (SMSTS, MCIOB, RICS).',
  },
  {
    step: '04',
    title: 'Offer control & 90-day retention',
    timeline: 'Offer–Day 90',
    summary:
      'Disciplined salary or day-rate negotiation, counter-offer mitigation through notice periods, and 30/60/90-day post-start alignment check-ins.',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Do you recruit across traditional construction as well as modular and offsite?',
    answer:
      'Yes. We operate two dedicated sector practices—Modular & Offsite Construction and Construction & Civil Engineering—placing permanent and temporary leadership, commercial, pre-construction, civils, MEP, and site delivery teams.',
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
