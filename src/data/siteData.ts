export type SpecialismId =
  | 'executive'
  | 'dfma'
  | 'manufacturing'
  | 'site-delivery';

export type SeniorityOption =
  | 'C-Suite'
  | 'Director'
  | 'Project & Site Mgmt'
  | 'Design, QS & Planning';

export type ConstructionSystemOption =
  | 'Volumetric Steel'
  | 'CLT & Timber'
  | 'Panelised LGS'
  | 'MEP Pods';

export type UrgencyOption =
  | 'Confidential Replacement'
  | 'Factory Scale-Up'
  | 'Project Mobilisation';

export interface NavLinkItem {
  label: string;
  href: string;
  id: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Why Modular', href: '#why-modular', id: 'why-modular' },
  { label: 'Specialisms', href: '#specialisms', id: 'specialisms' },
  { label: 'Search Methodology', href: '#methodology', id: 'methodology' },
  { label: 'Leadership & Talent', href: '#leadership-talent', id: 'leadership-talent' },
  { label: 'Insights', href: '#insights', id: 'insights' },
];

export interface BlueprintMetric {
  value: string;
  label: string;
  detail: string;
  code: string;
}

export const HERO_BENCHMARKS: BlueprintMetric[] = [
  {
    value: '96%',
    label: '12-Month Retention',
    detail: 'Audited across C-Suite, DfMA & Factory Leadership placements',
    code: 'BENCH-01',
  },
  {
    value: '14-Day',
    label: 'Shortlist Delivery',
    detail: 'Calibrated, competency-scored dossiers from brief lock-in',
    code: 'BENCH-02',
  },
  {
    value: '100%',
    label: 'Offsite & MMC Focus',
    detail: 'Zero generalist construction noise—exclusively volumetric & panelised',
    code: 'BENCH-03',
  },
];

export interface SystemCoverageItem {
  system: ConstructionSystemOption;
  category: string;
  activePool: string;
  keyMandates: string;
}

export const HERO_SYSTEM_COVERAGE: SystemCoverageItem[] = [
  {
    system: 'Volumetric Steel',
    category: 'Category 1 — 3D Structural Modules',
    activePool: '420+ Mapped Leaders',
    keyMandates: 'Plant Directors, Hot-Rolled/LGS Frame Leads, Crane Ops',
  },
  {
    system: 'CLT & Timber',
    category: 'Category 1 & 2 — Mass & Closed Panel',
    activePool: '310+ Mapped Leaders',
    keyMandates: 'CNC Line Heads, Timber Structural Leads, BOPAS QA',
  },
  {
    system: 'Panelised LGS',
    category: 'Category 2 — 2D Structural Framing',
    activePool: '380+ Mapped Leaders',
    keyMandates: 'Roll-Forming Ops Leads, DfMA Engineers, Facade Leads',
  },
  {
    system: 'MEP Pods',
    category: 'Category 3 & 5 — Pre-Assembled Units',
    activePool: '265+ Mapped Leaders',
    keyMandates: 'MEP Offsite Integration Leads, Utility Corridor Managers',
  },
];

export interface AdvantageColumn {
  code: string;
  title: string;
  traditionalFailure: string;
  modularStandard: string;
  metricsLabel: string;
  metricsValue: string;
  tags: string[];
}

export const MODULAR_ADVANTAGES: AdvantageColumn[] = [
  {
    code: 'MOD-01 // PRODUCTION FLUENCY',
    title: 'Factory-Floor & Lean Fluency',
    traditionalFailure:
      'Generalist recruiters confuse site-based project managers with manufacturing leaders—missing takt-time discipline and line balancing.',
    modularStandard:
      'Identifying leaders who understand takt time, automated production lines, station balancing, and OEE throughput—not just traditional site management.',
    metricsLabel: 'Target Line Efficiency',
    metricsValue: 'Takt-Driven OEE',
    tags: ['Takt Time Control', 'Automated Lines', 'Lean Six Sigma'],
  },
  {
    code: 'MOD-02 // DESIGN FREEZE',
    title: 'DfMA & Pre-Construction Rigor',
    traditionalFailure:
      'Conventional hires tolerate late-stage design drift on site, triggering catastrophic rework once modules hit the jigging floor.',
    modularStandard:
      'Headhunting technical leads who lock design, BIM/Revit LOD 400 tolerances, and MEP integration early before steel or timber is cut.',
    metricsLabel: 'Design Freeze Gate',
    metricsValue: 'RIBA Stage 3–4 Lock',
    tags: ['DfMA Governance', 'BIM / Revit LOD 400', 'MEP Clash-Free'],
  },
  {
    code: 'MOD-03 // BALANCE SHEET',
    title: 'Commercial & Warranty De-Risking',
    traditionalFailure:
      'Traditional QS talent relies on JCT site valuations and post-contract variations, destabilising factory working capital and lender confidence.',
    modularStandard:
      'Placing Commercial Directors and Project Directors experienced in BOPAS, NHBC Accepts, vesting certificates, and offsite cash-flow milestones.',
    metricsLabel: 'Assurance Standard',
    metricsValue: 'BOPAS & NHBC Accepts',
    tags: ['BOPAS / SCI', 'NHBC Accepts', 'Offsite Milestones'],
  },
];

export interface RoleSpec {
  title: string;
  mandateCode: string;
  scope: string;
  competencies: string[];
  typicalPackage: string;
}

export interface SpecialismVertical {
  id: SpecialismId;
  code: string;
  label: string;
  shortLabel: string;
  headline: string;
  summary: string;
  capabilities: string[];
  systems: string[];
  roles: RoleSpec[];
}

export const SPECIALISM_TABS: SpecialismVertical[] = [
  {
    id: 'site-delivery',
    code: 'VERT-01',
    label: 'Site Delivery, M&E & Turnkey Projects',
    shortLabel: 'Site, M&E & Delivery',
    headline:
      'From Modular Site & Installation Managers to Security-Cleared & Turnkey Leads',
    summary:
      'We supply permanent and interim/contract delivery specialists who take modular units from factory gate through cranage, M&E integration, snagging, and turnkey handover—including BPSS and SC-cleared personnel for defence, custodial, and healthcare estates.',
    capabilities: [
      'Modular & Senior Site Management (Perm & Contract)',
      'Crane Lift Plans & Rapid Installation Sequencing',
      'Security-Cleared Site Teams (BPSS / SC / MoD / MoJ)',
      'On-Site M&E Integration, Commissioning & Handover',
    ],
    systems: ['Cat 1 Volumetric', 'Cat 2 Panelised', 'Turnkey & Secure Sites'],
    roles: [
      {
        title: 'Modular Site Manager & Senior Site Manager',
        mandateCode: 'SITE-SM',
        scope:
          'Running daily site logistics, groundworks/podium interfaces, module landing, and internal finishing trades from mobilisation to PC.',
        competencies: ['SMSTS / CSCS Black', 'Podium & Slab Sign-Off', 'Perm & Interim'],
        typicalPackage: '£60k – £85k / £350–£475 Day Rate',
      },
      {
        title: 'Project Manager (PM)',
        mandateCode: 'SITE-PM',
        scope:
          'Owning programme delivery, subcontractor coordination, factory call-offs, and client reporting across multi-million-pound modular schemes.',
        competencies: ['Factory-to-Site Sync', 'JCT / NEC Delivery', 'Multi-Unit Builds'],
        typicalPackage: '£70k – £98k / £425–£550 Day Rate',
      },
      {
        title: 'Installation & Crane Manager',
        mandateCode: 'SITE-INST',
        scope:
          'Directing Appointed Person lift plans, abnormal-load deliveries, slinging teams, and 8–14 module-per-day safe craning sequences.',
        competencies: ['CPCS Appointed Person', 'JIT Traffic & Haulage', 'Sub-mm Tolerance'],
        typicalPackage: '£68k – £95k / £400–£525 Day Rate',
      },
      {
        title: 'M&E Manager',
        mandateCode: 'SITE-ME',
        scope:
          'Bridging pre-commissioned bathroom/utility pods and service corridors with site plant rooms, risers, testing, and Building Regs sign-off.',
        competencies: ['Pod-to-Riser Stitch', 'HVAC & Plant Commissioning', 'NICEIC / Gas Safe'],
        typicalPackage: '£72k – £98k / £425–£550 Day Rate',
      },
      {
        title: 'Security-Cleared Site Manager (BPSS / SC)',
        mandateCode: 'SITE-SEC',
        scope:
          'Managing live custodial (MoJ), defence (MoD), border, and critical national infrastructure modular builds under strict airlock and vetting controls.',
        competencies: ['Active BPSS / SC', 'Live Secure Estates', 'Zero-Incident H&S'],
        typicalPackage: '£70k – £95k / £425–£550 Day Rate',
      },
      {
        title: 'Modular Project Director',
        mandateCode: 'SITE-PD',
        scope:
          'Accountable for regional portfolios or flagship residential, education, and hospital turnkey modular programmes from ECI to final account.',
        competencies: ['Portfolio Leadership', 'Tier-1 Client Interface', 'Margin & Programme'],
        typicalPackage: '£115k – £160k + Package',
      },
    ],
  },
  {
    id: 'dfma',
    code: 'VERT-02',
    label: 'DfMA, Design & Planning',
    shortLabel: 'Design, DfMA & Planning',
    headline:
      'Design Managers, Project Planners, BIM Leads & Certified Offsite Engineering',
    summary:
      'Offsite programmes succeed when design freeze, planning logic, and manufacturing drawings lock early. We recruit Design Managers, Asta/P6 Planners, Heads of DfMA, and Structural Leads across permanent and project-based engagements.',
    capabilities: [
      'RIBA Stage 2–5 Design Management & Freeze Gates',
      'Integrated Factory-to-Site Planning (Asta / P6)',
      'Parametric Kit-of-Parts & Revit LOD 400 Automation',
      'Fire, Acoustic & BOPAS / NHBC Accepts Testing',
    ],
    systems: ['Asta / Primavera P6', 'BIM LOD 400', 'Steel & Timber'],
    roles: [
      {
        title: 'Design Manager',
        mandateCode: 'DFMA-DM',
        scope:
          'Coordinating external architects, structural consultants, and in-house CAD technicians to lock manufacturing information ahead of line entry.',
        competencies: ['RIBA 2–4 Freeze', 'Consultant Coordination', 'Perm & Contract'],
        typicalPackage: '£70k – £95k / £425–£525 Day Rate',
      },
      {
        title: 'Project Planner (Asta / P6)',
        mandateCode: 'DFMA-PLN',
        scope:
          'Building integrated tender, factory slot, haulage, cranage, and site-fit programmes that balance plant capacity with live site milestones.',
        competencies: ['Asta Powerproject / P6', 'Takt & Crane Logic', 'Delay & EOT Analysis'],
        typicalPackage: '£75k – £105k / £450–£575 Day Rate',
      },
      {
        title: 'Head of DfMA',
        mandateCode: 'DFMA-HD',
        scope:
          'Owning the standardised modular product platform, reducing part counts, and enforcing manufacturing-first engineering standards.',
        competencies: ['Kit-of-Parts Strategy', 'Value Engineering', 'CAD-to-CAM Workflows'],
        typicalPackage: '£110k – £150k + Bonus',
      },
      {
        title: 'BIM / Revit Lead',
        mandateCode: 'DFMA-BIM',
        scope:
          'Deploying automated Revit, Tekla, and Vertex BD models that output direct CNC machine files, BOM accuracy, and clash-free MEP routing.',
        competencies: ['LOD 400 Automation', 'BOM Extraction', 'ISO 19650 Compliance'],
        typicalPackage: '£68k – £98k + Benefits',
      },
      {
        title: 'Structural & Façade Engineer',
        mandateCode: 'DFMA-STR',
        scope:
          'Engineering multi-storey volumetric stacking, diaphragm action, lifting lugs, and factory-fitted unitised rainscreen cladding systems.',
        competencies: ['High-Rise Volumetric', 'Transit & Lifting Loads', 'Fire & Thermal'],
        typicalPackage: '£75k – £110k + Benefits',
      },
      {
        title: 'R&D Certification Manager',
        mandateCode: 'DFMA-RND',
        scope:
          'Managing full-scale fire, acoustic, and structural testing programmes to maintain BOPAS, KIWA, BBA, and NHBC Accepts accreditation.',
        competencies: ['NHBC / BOPAS Audits', 'BS EN Fire Testing', 'Technical Dossiers'],
        typicalPackage: '£80k – £115k + Package',
      },
    ],
  },
  {
    id: 'manufacturing',
    code: 'VERT-03',
    label: 'Manufacturing, Factory & Logistics',
    shortLabel: 'Factory & Logistics',
    headline:
      'Plant Directors, Production Leads, QA/QC & Abnormal-Load Logistics Control',
    summary:
      'From shop-floor station leadership and continuous improvement to factory-to-site transport and haulage, we place operational specialists who hit weekly module dispatch targets without compromising quality.',
    capabilities: [
      'Moving-Line & Static-Bay Takt Optimisation',
      'Factory-to-Site Haulage & Abnormal-Load Logistics',
      'Robotic Framing & CNC Line Commissioning',
      'Zero-Defect Factory Gate QA/QC Regimes',
    ],
    systems: ['Automated Lines', 'Lean Production', 'JIT Logistics'],
    roles: [
      {
        title: 'Plant & Factory Director',
        mandateCode: 'MFG-PLT',
        scope:
          'Directing 100,000–350,000 sq ft offsite facilities, leading 150–400 multi-skilled operatives, and hitting weekly bay dispatch schedules.',
        competencies: ['Throughput Scaling', 'Capex & Automation', 'Shift Architecture'],
        typicalPackage: '£115k – £165k + Bonus',
      },
      {
        title: 'Logistics Manager',
        mandateCode: 'MFG-LOG',
        scope:
          'Managing abnormal-load permits, fleet/low-loader scheduling, police escorts, marshalling yards, and just-in-time hook-to-truck sequencing.',
        competencies: ['STGO / Abnormal Loads', 'FORS / CLOCS Fleet', 'JIT Site Call-Offs'],
        typicalPackage: '£58k – £82k + Package',
      },
      {
        title: 'Production & Shift Manager',
        mandateCode: 'MFG-PRD',
        scope:
          'Leading daily assembly stations across framing, 1st/2nd fix MEP, drylining, and external cladding to keep takt time on beat.',
        competencies: ['Station Balancing', 'Multi-Trade Supervision', 'Daily Takt Targets'],
        typicalPackage: '£55k – £78k + Benefits',
      },
      {
        title: 'Lean / Continuous Improvement Lead',
        mandateCode: 'MFG-LEAN',
        scope:
          'Eliminating bay bottlenecks, reducing non-value-added material handling, and instilling 5S visual management on the factory floor.',
        competencies: ['Value Stream Mapping', 'OEE & Takt Balancing', 'Kaizen Delivery'],
        typicalPackage: '£70k – £100k + Benefits',
      },
      {
        title: 'Supply Chain & Procurement Head',
        mandateCode: 'MFG-SUP',
        scope:
          'Securing frame-steel coil, structural timber, MEP pods, and finishes agreements aligned to rolling factory build schedules.',
        competencies: ['JIT Call-Offs', 'Commodity Hedging', 'Supplier Quality'],
        typicalPackage: '£85k – £130k + Package',
      },
      {
        title: 'QA/QC Manager',
        mandateCode: 'MFG-QA',
        scope:
          'Enforcing digital golden-thread inspection gates at every bay so modules leave the factory snag-free and Building Safety Act compliant.',
        competencies: ['Golden Thread QA', 'ISO 9001 / 14001', 'Sign-Off Protocols'],
        typicalPackage: '£65k – £90k + Benefits',
      },
    ],
  },
  {
    id: 'executive',
    code: 'VERT-04',
    label: 'Executive, Commercial & Contracts',
    shortLabel: 'Commercial & Exec',
    headline:
      'Contracts Managers, Quantity Surveyors, Commercial Directors & Board Search',
    summary:
      'Whether you need an experienced Modular Contracts Manager or Senior QS on a live build, or a Managing Director to scale a national manufacturing platform, we cover every commercial and boardroom mandate.',
    capabilities: [
      'Contracts Management & Multi-Site Portfolio Control',
      'Modular Quantity Surveying, Valuations & Cost Control',
      'BOPAS / NHBC Accepts & Offsite Vesting Cash-Flow',
      'Board-Level P&L, M&A & Institutional Growth',
    ],
    systems: ['JCT & NEC Offsite', 'BOPAS / Vesting', 'Board Governance'],
    roles: [
      {
        title: 'Contracts Manager',
        mandateCode: 'EXEC-CM',
        scope:
          'Overseeing multiple live modular sites simultaneously—managing PMs, Site Managers, client progress meetings, commercial risk, and H&S.',
        competencies: ['Multi-Site Oversight', 'Client & Subcontract Control', 'Programme Recovery'],
        typicalPackage: '£85k – £115k + Car / Bonus',
      },
      {
        title: 'Quantity Surveyor (QS & Senior QS)',
        mandateCode: 'EXEC-QS',
        scope:
          'Managing factory-and-site cost reporting, procurement packages, offsite vesting valuations, variations, and final accounts.',
        competencies: ['Offsite Valuations', 'Subcontract Procurement', 'Perm & Contract'],
        typicalPackage: '£60k – £92k / £375–£490 Day Rate',
      },
      {
        title: 'Commercial Director',
        mandateCode: 'EXEC-COM',
        scope:
          'Structuring offsite-aligned contracts, factory vesting schedules, NHBC Accepts / BOPAS bankability, and Tier-1 framework bids.',
        competencies: ['Offsite Cash-Flow', 'BOPAS / Warranty Risk', 'Framework Bidding'],
        typicalPackage: '£140k – £205k + Package',
      },
      {
        title: 'Managing Director',
        mandateCode: 'EXEC-MD',
        scope:
          'Full P&L accountability across multi-line manufacturing facilities, commercial pipeline conversion, and institutional investor reporting.',
        competencies: ['Order-Book Balancing', 'PE / Board Governance', 'Margin Protection'],
        typicalPackage: '£175k – £260k + Equity / LTIP',
      },
      {
        title: 'Chief Operating Officer',
        mandateCode: 'EXEC-COO',
        scope:
          'Synchronising factory throughput, engineering design freeze, supply chain resilience, and on-site cranage & handover schedules.',
        competencies: ['Factory-to-Site Sync', 'Multi-Shift Scaling', 'Capex Deployment'],
        typicalPackage: '£160k – £235k + Bonus',
      },
      {
        title: 'M&A / Growth Director',
        mandateCode: 'EXEC-MNA',
        scope:
          'Leading bolt-on acquisitions across LGS, timber, and MEP pod supply chains while securing public-sector & build-to-rent frameworks.',
        competencies: ['Platform Expansion', 'BTR / Healthcare Growth', 'JV Structuring'],
        typicalPackage: '£140k – £195k + Carry',
      },
    ],
  },
];

export interface MethodologyStage {
  step: string;
  phaseTag: string;
  title: string;
  timeline: string;
  summary: string;
  deliverables: string[];
  clientCheckpoint: string;
  factoryAnalogy: string;
}

export const METHODOLOGY_STAGES: MethodologyStage[] = [
  {
    step: '01',
    phaseTag: 'GET READY',
    title: 'Get Ready — Blueprint & Brief Calibration',
    timeline: 'Days 1 – 3',
    summary:
      'Deep technical audit of factory capacity, live project pipeline, structural system constraints, and exact leadership gaps before touching the market.',
    deliverables: [
      'On-site or virtual factory & engineering line diagnostic',
      'Competency scorecard calibrated to Category 1–5 MMC requirements',
      'Compensation, LTIP, and relocation benchmarking against Tier-1 peers',
      'NDA-protected Search Specification & target competitor exclusion list',
    ],
    clientCheckpoint: 'Mandate Blueprint Sign-Off & Target List Approval',
    factoryAnalogy: 'Design Freeze & Bill of Materials',
  },
  {
    step: '02',
    phaseTag: 'GET SET',
    title: 'Get Set — Passive Market Mapping',
    timeline: 'Days 4 – 9',
    summary:
      'Discreet, partner-led headhunting across Tier-1 volumetric, LGS, CLT, and MEP offsite competitors—plus adjacent automotive and precision manufacturing talent.',
    deliverables: [
      'Exhaustive 100% primary-research org chart mapping across target businesses',
      'Direct confidential approach to passive high-performers not on job boards',
      'Cross-sector outreach into automated manufacturing where lean rigor is critical',
      'Live weekly market intelligence & candidate sentiment reporting',
    ],
    clientCheckpoint: 'Longlist Calibration & Market Feedback Review',
    factoryAnalogy: 'Precision Procurement & Jig Setup',
  },
  {
    step: '03',
    phaseTag: 'TECHNICAL AUDIT',
    title: 'Technical & Cultural Vetting',
    timeline: 'Days 10 – 14',
    summary:
      'Competency-scored shortlists delivered within 14 days with full candidate assessment dossiers covering production metrics, DfMA fluency, and commercial rigour.',
    deliverables: [
      'Structured technical interviews testing takt time, BOPAS, or BIM LOD 400 depth',
      'Verified track record of factory throughput, safety, or turnkey margin delivery',
      'Standardised Executive Assessment Dossier for every shortlisted leader',
      'Structured panel scheduling and technical case-study coordination',
    ],
    clientCheckpoint: '14-Day Shortlist Delivery & Panel Interviews',
    factoryAnalogy: 'Factory Gate QA/QC Inspection',
  },
  {
    step: '04',
    phaseTag: 'DELIVERY & LOCK',
    title: 'Mobilisation & Retention',
    timeline: 'Offer – Day 90',
    summary:
      'Disciplined offer structuring, counter-offer mitigation during notice periods, and structured 30/60/90-day onboarding check-ins to protect your 12-month retention.',
    deliverables: [
      'Compensation, notice buyout, and equity package negotiation support',
      'Pre-resignation counter-offer stress testing and resignation coaching',
      'Weekly notice-period engagement to prevent pipeline drop-off',
      '30, 60, and 90-day post-start executive alignment reviews',
    ],
    clientCheckpoint: 'Signed Acceptance & 90-Day Integration Sign-Off',
    factoryAnalogy: 'Site Cranage, Stitch & Handover',
  },
];

export interface EstimatorOutput {
  scarcityRating: 'High' | 'Very High' | 'Critical';
  searchModel: string;
  shortlistTimeline: string;
  mappedPool: string;
  assessmentDepth: string;
  systemFocusNotes: string;
  recommendedFirstStep: string;
}

export function calculateEstimatorResult(
  seniority: SeniorityOption,
  system: ConstructionSystemOption,
  urgency: UrgencyOption
): EstimatorOutput {
  const poolBySystem: Record<ConstructionSystemOption, Record<SeniorityOption, string>> = {
    'Volumetric Steel': {
      'C-Suite': '45–60 Tier-1/2 Executives Mapped',
      Director: '85–110 Senior Leaders Mapped',
      'Project & Site Mgmt': '190+ Verified Site, PM & Install Leads',
      'Design, QS & Planning': '160+ Design, QS & Planner Specialists',
    },
    'CLT & Timber': {
      'C-Suite': '35–50 Mass & Timber Execs Mapped',
      Director: '65–90 Operations & Tech Directors',
      'Project & Site Mgmt': '140+ Timber Site & Install Managers',
      'Design, QS & Planning': '125+ Timber Design, QS & CNC Leads',
    },
    'Panelised LGS': {
      'C-Suite': '40–55 Framing & MMC Execs Mapped',
      Director: '75–100 Commercial & Ops Leaders',
      'Project & Site Mgmt': '165+ LGS Site, Crane & PM Leads',
      'Design, QS & Planning': '145+ Frame Design, QS & Planners',
    },
    'MEP Pods': {
      'C-Suite': '30–45 Offsite MEP Execs Mapped',
      Director: '60–85 Integration & Plant Directors',
      'Project & Site Mgmt': '130+ M&E, Logistics & Install Leads',
      'Design, QS & Planning': '115+ BIM, Design & M&E QS Specialists',
    },
  };

  const focusBySystem: Record<ConstructionSystemOption, string> = {
    'Volumetric Steel':
      'Assess multi-storey hot-rolled/LGS structural tolerances, automated weld/jig throughput, NHBC Accepts compliance, and abnormal-load cranage interfaces.',
    'CLT & Timber':
      'Evaluate 5-axis CNC line balancing, moisture/weathering site protection protocols, closed-panel insulation sequencing, and Eurocode 5 structural expertise.',
    'Panelised LGS':
      'Test roll-forming line OEE, Vertex BD/Tekla-to-machine automation, windpost/facade interface engineering, and rapid crane-erect sequencing.',
    'MEP Pods':
      'Verify Revit LOD 400 clash-free corridor design, pre-commissioned factory testing bays, riser-to-pod site stitching, and JIT call-off logistics.',
  };

  let searchModel = 'Retained Executive Search';
  if (
    (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning') &&
    urgency === 'Project Mobilisation'
  ) {
    searchModel = 'Rapid Site & Project Mobilisation (Perm / Interim)';
  } else if (
    (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning') &&
    urgency !== 'Confidential Replacement'
  ) {
    searchModel = 'Dedicated Technical & Delivery Sprint';
  } else if (urgency === 'Factory Scale-Up' && seniority !== 'C-Suite') {
    searchModel = 'Multi-Hire Campaign Architecture';
  } else if (urgency === 'Confidential Replacement') {
    searchModel = 'Discreet Retained Replacement (NDA-First)';
  }

  let shortlistTimeline = '14 Calendar Days';
  if (seniority === 'C-Suite' && urgency === 'Confidential Replacement') {
    shortlistTimeline = '14–18 Calendar Days (NDA Dual-Track)';
  } else if (
    urgency === 'Project Mobilisation' &&
    (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning')
  ) {
    shortlistTimeline = '5–10 Calendar Days (Mobilisation Ready)';
  } else if (seniority === 'Project & Site Mgmt' || seniority === 'Design, QS & Planning') {
    shortlistTimeline = '7–12 Calendar Days (Vetted Shortlist)';
  } else if (urgency === 'Factory Scale-Up') {
    shortlistTimeline = '14 Days First Wave + Rolling Cohort';
  }

  const assessmentDepth =
    seniority === 'C-Suite'
      ? 'Board-Level P&L Audit + Investor/PE Referencing + 90-Day Retention SLA'
      : seniority === 'Director'
        ? 'Operational Throughput Audit + BOPAS/Commercial Vetting + Competency Dossier'
        : seniority === 'Project & Site Mgmt'
          ? 'SMSTS/CPCS/SC Clearance Check + Modular Crane & Turnkey Track Record'
          : 'Asta/P6, Revit LOD 400 or Offsite Valuation Audit + Design-Freeze Vetting';

  const recommendedFirstStep =
    urgency === 'Confidential Replacement'
      ? '45-minute partner NDA briefing to lock target exclusions before discreet outreach.'
      : urgency === 'Factory Scale-Up'
        ? 'Facility capacity & shift-structure calibration call to sequence hiring waves.'
        : 'Site start date, clearance level (BPSS/SC), and crane-programme review to lock immediate shortlists.';

  const scarcityRating: 'High' | 'Very High' | 'Critical' =
    seniority === 'C-Suite'
      ? 'Critical'
      : seniority === 'Director' || system === 'CLT & Timber' || system === 'MEP Pods'
        ? 'Very High'
        : 'High';

  return {
    scarcityRating,
    searchModel,
    shortlistTimeline,
    mappedPool: poolBySystem[system][seniority],
    assessmentDepth,
    systemFocusNotes: focusBySystem[system],
    recommendedFirstStep,
  };
}

export interface InsightArticle {
  id: string;
  code: string;
  category: string;
  readTime: string;
  title: string;
  summary: string;
  keyTakeaway: string;
  body: string[];
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [
  {
    id: 'automotive-to-modular',
    code: 'BRIEF-01',
    category: 'FACTORY LEADERSHIP',
    readTime: '4 MIN READ',
    title: 'Why Automotive Lean Leaders Stall Without Construction Commercial Fluency',
    summary:
      'Importing Tier-1 automotive Plant Directors solves shop-floor takt discipline—but only when paired with bespoke offsite commercial governance.',
    keyTakeaway:
      'Pair automotive OEE discipline with MMC-native design freeze gates to avoid WIP gridlock.',
    body: [
      'Over the past five years, volumetric manufacturers have repeatedly recruited Plant Directors directly from automotive and aerospace assembly lines. While these leaders bring indispensable rigor in 5S, station balancing, and overall equipment effectiveness (OEE), many hit an unexpected wall within six months.',
      'Unlike automotive manufacturing—where a single platform runs for years across hundreds of thousands of units—modular building pipelines remain sensitive to planning delays, groundworks slippage, and late-stage client variations. When a project misses its design-freeze gate, a moving assembly line starves or floods with incomplete work-in-progress.',
      'The highest-performing offsite facilities solve this by pairing Lean Manufacturing Directors with a dedicated Head of DfMA and an offsite-literate Commercial Director. At Talent Partners, we evaluate operational leaders not solely on factory throughput, but on how effectively they defend RIBA Stage 3–4 freeze gates and manage variable build schedules.',
    ],
  },
  {
    id: 'dfma-stage-3-bottleneck',
    code: 'BRIEF-02',
    category: 'DFMA & ENGINEERING',
    readTime: '5 MIN READ',
    title: 'Breaking the RIBA Stage 3 Bottleneck in Volumetric & Panelised Platforms',
    summary:
      'How high-output MMC businesses structure BIM LOD 400 and kit-of-parts leadership so factory jigs never wait on unverified drawings.',
    keyTakeaway:
      'Treat the DfMA Lead as the commercial bridge between architectural intent and CNC output.',
    body: [
      'Every hour of unplanned downtime on an automated LGS roll-former or volumetric steel jigging bay erodes factory gross margin. Yet in post-placement audits across UK and European MMC facilities, the root cause of factory delay is rarely shop-floor labour—it is uncoordinated Stage 3–4 technical information.',
      'Generalist BIM Coordinators trained in traditional main contracting focus on clash detection for site installation. Modular factories require BIM/Revit Leads who think in manufacturing assemblies, automated bills of materials (BOMs), and sub-millimetre fabrication tolerances.',
      'When appointing a Head of DfMA or Lead Structural Engineer, our technical vetting examines real-world kit-of-parts standardisation ratios, direct CAD-to-CAM automation experience, and proven collaboration with BOPAS/NHBC Accepts assessors.',
    ],
  },
  {
    id: 'bopas-nhbc-commercial',
    code: 'BRIEF-03',
    category: 'COMMERCIAL & RISK',
    readTime: '4 MIN READ',
    title: 'Structuring Offsite Cash-Flow: The New Commercial Director Mandate',
    summary:
      'Why traditional JCT valuation mindsets break modular balance sheets—and what institutional lenders demand from MMC commercial leaders.',
    keyTakeaway:
      'Vesting certificates, accredited warranties, and milestone-linked deposits are non-negotiable.',
    body: [
      'Traditional construction contracting runs on negative working capital: main contractors invoice monthly in arrears while passing payment delays down the supply chain. Offsite manufacturing flips that financial model completely, requiring upfront raw material procurement and fixed factory overhead recovery before a single crane reaches site.',
      'Appointing a Commercial Director from a conventional Tier-1 contractor without recalibrating their contractual playbook exposes a modular business to severe cash troughs. Effective MMC commercial leaders build watertight factory vesting agreements, lender-approved escrow structures, and unambiguous NHBC Accepts / BOPAS warranty trails.',
      'Talent Partners benchmarks commercial candidates specifically on offsite milestone negotiation, pre-construction risk transfer, and institutional funder engagement—ensuring growth never outruns balance-sheet resilience.',
    ],
  },
];

export interface ProjectShowcaseItem {
  id: string;
  code: string;
  title: string;
  systemTag: string;
  specLabel: string;
  imageSrc: string;
  imageAlt: string;
  summary: string;
  placedRoles: string[];
  specialismId: SpecialismId;
  specialismLabel: string;
  briefSystem: ConstructionSystemOption;
}

export const PROJECT_SHOWCASE: ProjectShowcaseItem[] = [
  {
    id: 'architectural-pavilion',
    code: 'SHOW-01',
    title: 'Architectural Volumetric Pavilion',
    systemTag: 'Category 1 Volumetric Steel & Timber',
    specLabel: 'Factory-Fitted Glazing & Timber Rainscreen',
    imageSrc: '/images/modular-hero-pavilion.jpg',
    imageAlt:
      'Finished single-storey volumetric modular building with anthracite fascia, full-height glazing, and vertical timber cladding',
    summary:
      'Precision factory-finished architectural module incorporating unitised structural glazing, standing-seam dark cladding, and vertical timber rainscreen—delivered snag-free for commercial and hospitality deployment.',
    placedRoles: ['Design Manager', 'Head of DfMA', 'Plant & Factory Director'],
    specialismId: 'dfma',
    specialismLabel: 'DfMA, Design & Planning',
    briefSystem: 'Volumetric Steel',
  },
  {
    id: 'multi-storey-hq',
    code: 'SHOW-02',
    title: 'Multi-Storey Volumetric Operations HQ',
    systemTag: 'Category 1 Stacked 3D Steel Modules',
    specLabel: '2-Storey Stacked Structural Modules',
    imageSrc: '/images/modular-two-storey-hq.jpg',
    imageAlt:
      'Two-storey stacked modular commercial operations building with crisp grey cladding, green architectural fascia, and integrated HVAC plant',
    summary:
      'Two-storey stacked volumetric commercial and logistics headquarters engineered with factory-integrated MEP plant, acoustic compartmentation, and rapid multi-module crane assembly.',
    placedRoles: [
      'Project Manager (PM)',
      'Modular Site Manager',
      'M&E Manager',
    ],
    specialismId: 'site-delivery',
    specialismLabel: 'Site Delivery, M&E & Turnkey Projects',
    briefSystem: 'Volumetric Steel',
  },
  {
    id: 'turnkey-welfare',
    code: 'SHOW-03',
    title: 'Turnkey Commercial & Welfare Deployment',
    systemTag: 'Rapid Offsite Turnkey Delivery',
    specLabel: 'DDA Ramp Integration & Rapid Commissioning',
    imageSrc: '/images/modular-turnkey-site.jpg',
    imageAlt:
      'Completed single-storey dark olive modular building installed on concrete slab with yellow DDA-compliant access ramp and canopy',
    summary:
      'Turnkey single-storey modular facility installed onto prepared groundworks with pre-commissioned utilities, compliant DDA access ramp, and immediate operational handover.',
    placedRoles: [
      'Installation & Crane Manager',
      'Logistics Manager',
      'QA/QC Manager',
    ],
    specialismId: 'manufacturing',
    specialismLabel: 'Manufacturing, Factory & Logistics',
    briefSystem: 'Volumetric Steel',
  },
];

export interface HiringChallengeRow {
  code: string;
  challenge: string;
  approach: string;
}

export const HIRING_CHALLENGES: HiringChallengeRow[] = [
  {
    code: 'DIAG-01',
    challenge:
      'Proven volumetric Plant Directors, Heads of DfMA, and MMC Commercial Directors rarely browse job boards or answer generic agency outreach.',
    approach:
      'Partner-led, primary market mapping across Tier-1 offsite, precision automotive, and automated timber leaders—engaging passive talent confidentially.',
  },
  {
    code: 'DIAG-02',
    challenge:
      'Site-centric construction managers struggle when placed onto moving assembly lines—missing takt-time discipline, OEE metrics, and station balancing.',
    approach:
      'Structured technical vetting calibrated around line throughput, WIP control, and factory-gate quality rather than traditional site supervision alone.',
  },
  {
    code: 'DIAG-03',
    challenge:
      'Late-stage design drift and uncoordinated BIM models starve CNC lines and create expensive rework once steel or timber modules reach the jig.',
    approach:
      'Targeting technical leaders with verified RIBA Stage 3–4 design-freeze rigor, Revit LOD 400 automation, and direct CAD-to-CAM workflows.',
  },
  {
    code: 'DIAG-04',
    challenge:
      'Conventional JCT valuation habits break modular balance sheets, leaving factory overheads unfunded and institutional lenders exposed.',
    approach:
      'Placing Commercial & Project Directors fluent in BOPAS, NHBC Accepts, factory vesting certificates, and milestone-aligned cash-flow structures.',
  },
  {
    code: 'DIAG-05',
    challenge:
      'Aggressive counter-offers during 3-to-6 month executive notice periods derail factory scale-ups and critical site crane dates.',
    approach:
      'Disciplined offer architecture, pre-resignation stress testing, weekly notice-period retention touchpoints, and 90-day post-start check-ins.',
  },
];

export interface AccreditationPillar {
  code: string;
  title: string;
  badge: string;
  summary: string;
  standards: string[];
}

export const ACCREDITATION_PILLARS: AccreditationPillar[] = [
  {
    code: 'ASSURE-01',
    title: 'BOPAS & NHBC Accepts',
    badge: '60-Year Bankability',
    summary:
      'We evaluate leadership track records in securing mortgageable, institutional lender-backed warranties and factory production audits.',
    standards: [
      'BOPAS Accreditation Audits',
      'NHBC Accepts Technical Sign-Off',
      'SCI & KIWA System Certification',
    ],
  },
  {
    code: 'ASSURE-02',
    title: 'Building Safety Act & Security-Cleared Sites',
    badge: 'BPSS / SC & Gateway 2/3',
    summary:
      'Every site, engineering, and QA appointment is screened for digital golden-thread compliance, fire/acoustic sign-off, and BPSS/SC vetting for secure estates.',
    standards: [
      'BPSS & SC Cleared Site Managers (MoD / MoJ)',
      'HRB Gateway 2 / 3 & BS EN Fire Dossiers',
      'Zero-Defect Factory Gate QA',
    ],
  },
  {
    code: 'ASSURE-03',
    title: 'ISO 19650 BIM & Lean Manufacturing',
    badge: 'Factory-to-Site Precision',
    summary:
      'Bridging digital kit-of-parts standardisation with automotive-grade continuous improvement across steel, timber, and MEP pod facilities.',
    standards: [
      'ISO 19650 BIM LOD 400',
      'ISO 9001 / 14001 Quality Control',
      'Lean Six Sigma & OEE Balancing',
    ],
  },
];

export interface SeniorityTier {
  code: string;
  tier: string;
  headline: string;
  description: string;
  sampleMandates: string[];
}

export const SENIORITY_TIERS: SeniorityTier[] = [
  {
    code: 'TIER-01',
    tier: 'Site, Installation & Project Delivery',
    headline: 'Boots-on-the-Ground Modular Assembly & Secure Sites',
    description:
      'Permanent and interim site leaders fluent in crane sequencing, podium interfaces, M&E stitching, and BPSS/SC-cleared secure estates.',
    sampleMandates: [
      'Modular & Senior Site Managers',
      'Security-Cleared Site Managers (BPSS / SC)',
      'Installation & Crane Managers',
      'Project Managers & M&E Managers',
    ],
  },
  {
    code: 'TIER-02',
    tier: 'Design, Commercial, Planning & Factory',
    headline: 'Technical, Financial, Scheduling & Plant Control',
    description:
      'The technical and commercial backbone connecting factory throughput with predictable site handovers, cost control, and design-freeze discipline.',
    sampleMandates: [
      'Design Managers & Heads of DfMA',
      'Quantity Surveyors (QS) & Contracts Managers',
      'Project Planners (Asta / P6) & BIM Leads',
      'Plant Directors, Logistics & QA/QC Managers',
    ],
  },
  {
    code: 'TIER-03',
    tier: 'Executive & Board Search',
    headline: 'Retained C-Suite & PE-Backed Platform Leadership',
    description:
      'Confidential, board-level retained search for Chief Executives, Managing Directors, COOs, and Commercial Directors scaling institutional offsite platforms.',
    sampleMandates: [
      'Managing Directors & CEOs',
      'Chief Operating Officers',
      'Commercial & Pre-Construction Directors',
      'Modular Project & M&A Directors',
    ],
  },
];

export interface RoleDirectoryGroup {
  code: string;
  group: string;
  verticalId: SpecialismId;
  verticalLabel: string;
  roles: string[];
}

export const ALL_COVERED_ROLES: RoleDirectoryGroup[] = [
  {
    code: 'DIR-01',
    group: 'Site & Installation Leadership',
    verticalId: 'site-delivery',
    verticalLabel: 'Site Delivery, M&E & Turnkey Projects',
    roles: [
      'Modular Site Manager',
      'Senior Site Manager',
      'Security-Cleared Site Manager',
      'Installation Manager',
      'Crane Appointed Person',
      'Finishing & Snagging Manager',
    ],
  },
  {
    code: 'DIR-02',
    group: 'Project, Contracts & M&E',
    verticalId: 'site-delivery',
    verticalLabel: 'Site Delivery, M&E & Turnkey Projects',
    roles: [
      'Project Manager (PM)',
      'Contracts Manager',
      'M&E Manager',
      'MEP Offsite Integration Lead',
      'Modular Project Director',
      'Commissioning Manager',
    ],
  },
  {
    code: 'DIR-03',
    group: 'Commercial, QS & Estimating',
    verticalId: 'executive',
    verticalLabel: 'Executive, Commercial & Contracts',
    roles: [
      'Quantity Surveyor (QS)',
      'Senior Quantity Surveyor',
      'Commercial Manager',
      'Commercial Director',
      'Modular Estimator',
      'Pre-Construction Director',
    ],
  },
  {
    code: 'DIR-04',
    group: 'Design, DfMA & Planning',
    verticalId: 'dfma',
    verticalLabel: 'DfMA, Design & Planning',
    roles: [
      'Design Manager',
      'Project Planner',
      'Head of DfMA',
      'BIM / Revit Lead',
      'Structural & Façade Engineer',
      'R&D Certification Manager',
    ],
  },
  {
    code: 'DIR-05',
    group: 'Factory, Logistics & Quality',
    verticalId: 'manufacturing',
    verticalLabel: 'Manufacturing, Factory & Logistics',
    roles: [
      'Plant & Factory Director',
      'Logistics Manager',
      'Production & Shift Manager',
      'Lean / CI Lead',
      'Supply Chain Head',
      'QA/QC Manager',
    ],
  },
  {
    code: 'DIR-06',
    group: 'Board & Executive Search',
    verticalId: 'executive',
    verticalLabel: 'Executive, Commercial & Contracts',
    roles: [
      'Managing Director',
      'Chief Operating Officer',
      'M&A / Growth Director',
      'Operations Director',
      'Finance Director',
      'Non-Executive Advisor',
    ],
  },
];

export interface FaqItem {
  code: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    code: 'FAQ-01',
    question: 'Which modular construction systems and MMC categories does Talent Partners cover?',
    answer:
      'We operate exclusively across Modern Methods of Construction—covering Category 1 volumetric steel and timber systems, Category 2 panelised LGS and closed-panel timber frames, Category 3/5 MEP utility pods and bathroom pods, and hybrid offsite platforms across residential, BTR, healthcare, education, commercial, and custodial sectors.',
  },
  {
    code: 'FAQ-02',
    question: 'Why do you not run a public jobs board like generalist construction agencies?',
    answer:
      'The offsite manufacturing leadership pool is compact and highly competitive. Senior Plant Directors, Heads of DfMA, and Commercial Directors rarely apply to public adverts. We operate through research-led, partner-delivered headhunting so both client expansion plans and candidate career moves remain strictly confidential.',
  },
  {
    code: 'FAQ-03',
    question: 'How does your "One Partner Per Modular Platform" exclusivity work?',
    answer:
      'When retained on a critical mandate, we enforce clear conflict-free off-limits agreements. We never headhunt from an active client partner, and we verify target competitor mapping with you in Stage 01 (Get Ready) before any outreach begins.',
  },
  {
    code: 'FAQ-04',
    question: 'Do you cover both site delivery roles and permanent or interim/contract hires?',
    answer:
      'Yes. Alongside retained C-Suite, DfMA, and Factory Director searches, we cover all modular project delivery roles on both permanent and contract/interim terms—including Modular Site Managers, Senior Site Managers, Security-Cleared (BPSS/SC) Site Managers, Installation Managers, PMs, Contracts Managers, M&E Managers, Design Managers, QSs, Planners, and Logistics Managers.',
  },
  {
    code: 'FAQ-05',
    question: 'Can you recruit Lean manufacturing leaders from automotive or aerospace into modular factories?',
    answer:
      'Yes. We actively bridge precision automotive, aerospace, and automated joinery talent into offsite construction—pairing their OEE and takt-time rigor with MMC-literate DfMA and commercial leadership so shop-floor discipline translates into profitable project delivery.',
  },
];


