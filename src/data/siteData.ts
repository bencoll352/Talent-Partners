export type SpecialismId =
  | 'executive'
  | 'dfma'
  | 'manufacturing'
  | 'site-delivery';

export type SeniorityOption = 'C-Suite' | 'Director' | 'Senior Technical';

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
    id: 'executive',
    code: 'VERT-01',
    label: 'Executive & C-Suite',
    shortLabel: 'Executive & C-Suite',
    headline: 'Boardroom & P&L Leadership Built for Capital-Intensive Offsite Scale',
    summary:
      'We partner with PE-backed modular platforms, Tier-1 offsite divisions, and venture-funded MMC innovators to appoint executives who balance fixed factory overheads with predictable order-book conversion.',
    capabilities: [
      'Factory P&L & Working Capital Stewardship',
      'Institutional Fundraise & M&A Integration',
      'Long-Term Pipeline & Framework Contracting',
      'Board-Level Turnaround & Throughput Scaling',
    ],
    systems: ['Cat 1 Volumetric', 'Cat 2 Panelised', 'Hybrid Platforms'],
    roles: [
      {
        title: 'Managing Director',
        mandateCode: 'EXEC-MD',
        scope:
          'Full P&L accountability across multi-line manufacturing facilities, commercial pipeline conversion, and institutional investor reporting.',
        competencies: ['Order-Book Balancing', 'PE / Board Governance', 'Margin Protection'],
        typicalPackage: '£180k – £260k + Equity / LTIP',
      },
      {
        title: 'Chief Operating Officer',
        mandateCode: 'EXEC-COO',
        scope:
          'Synchronising factory throughput, engineering design freeze, supply chain resilience, and on-site cranage & handover schedules.',
        competencies: ['Factory-to-Site Sync', 'Multi-Shift Scaling', 'Capex Deployment'],
        typicalPackage: '£165k – £235k + Bonus',
      },
      {
        title: 'Commercial Director',
        mandateCode: 'EXEC-COM',
        scope:
          'Structuring offsite-aligned contracts, factory vesting schedules, NHBC Accepts / BOPAS bankability, and Tier-1 framework bids.',
        competencies: ['Offsite Cash-Flow', 'BOPAS / Warranty Risk', 'JCT & NEC Offsite'],
        typicalPackage: '£150k – £210k + Package',
      },
      {
        title: 'M&A / Growth Director',
        mandateCode: 'EXEC-MNA',
        scope:
          'Leading bolt-on acquisitions across LGS, timber, and MEP pod supply chains while securing public-sector & build-to-rent frameworks.',
        competencies: ['Platform Expansion', 'BTR / Healthcare Growth', 'JV Structuring'],
        typicalPackage: '£145k – £195k + Carry',
      },
    ],
  },
  {
    id: 'dfma',
    code: 'VERT-02',
    label: 'DfMA, Design & Engineering',
    shortLabel: 'DfMA & Engineering',
    headline: 'Digital Thread, Kit-of-Parts Architecture & Accredited Technical Rigor',
    summary:
      'Offsite margins are won or lost before a single CNC machine runs. We headhunt technical leaders who translate architectural intent into repeatable, tolerance-locked manufacturing kits.',
    capabilities: [
      'Parametric Kit-of-Parts & Standardisation',
      'RIBA Stage 2–4 Design Freeze Governance',
      'Fire, Acoustic & Structural Testing (BS/EN)',
      'PLM-to-CNC & Revit-to-Factory Workflows',
    ],
    systems: ['BIM LOD 400', 'LGS & Hot-Rolled', 'CLT & Glulam'],
    roles: [
      {
        title: 'Head of DfMA',
        mandateCode: 'DFMA-HD',
        scope:
          'Owning the standardised modular product platform, reducing part counts, and enforcing strict design-freeze gates ahead of production.',
        competencies: ['Kit-of-Parts Strategy', 'Value Engineering', 'Manufacturing Tolls'],
        typicalPackage: '£115k – £155k + Bonus',
      },
      {
        title: 'BIM / Revit Leads',
        mandateCode: 'DFMA-BIM',
        scope:
          'Deploying automated Revit, Tekla, and Vertex BD models that drive direct machine files, BOM accuracy, and zero-clash MEP routing.',
        competencies: ['LOD 400 Automation', 'BOM Extraction', 'ISO 19650 Compliance'],
        typicalPackage: '£75k – £105k + Benefits',
      },
      {
        title: 'Structural & Façade Engineers',
        mandateCode: 'DFMA-STR',
        scope:
          'Engineering multi-storey volumetric stacking, diaphragm action, crane lifting lugs, and factory-fitted unitised rainscreen systems.',
        competencies: ['High-Rise Volumetric', 'Lifting & Transit Loads', 'Fire & Thermal'],
        typicalPackage: '£80k – £115k + Benefits',
      },
      {
        title: 'R&D Certification Managers',
        mandateCode: 'DFMA-RND',
        scope:
          'Managing full-scale fire, acoustic, and structural test programmes to secure BOPAS, KIWA, BBA, and NHBC Accepts system sign-off.',
        competencies: ['NHBC / BOPAS Audits', 'BS EN Fire Testing', 'Technical Dossiers'],
        typicalPackage: '£85k – £120k + Package',
      },
    ],
  },
  {
    id: 'manufacturing',
    code: 'VERT-03',
    label: 'Manufacturing & Factory Ops',
    shortLabel: 'Manufacturing & Ops',
    headline: 'Automotive-Grade Takt Discipline Inside High-Output Modular Facilities',
    summary:
      'We bridge precision manufacturing (automotive, aerospace, automated joinery) and offsite construction—placing operational leaders who elevate OEE, quality consistency, and shift productivity.',
    capabilities: [
      'Moving-Line & Static-Bay Takt Optimisation',
      'Robotic Framing & CNC Line Commissioning',
      'Just-in-Time Offsite Supply Chain Control',
      'Zero-Defect Factory Gate QA/QC Regimes',
    ],
    systems: ['Automated Lines', 'Lean Production', 'QA/QC Gates'],
    roles: [
      {
        title: 'Plant & Factory Directors',
        mandateCode: 'MFG-PLT',
        scope:
          'Directing 100,000–350,000 sq ft offsite plants, managing 150–400 multi-skilled operatives, and hitting weekly module dispatch targets.',
        competencies: ['Throughput Scaling', 'Capex & Automation', 'Shift Architecture'],
        typicalPackage: '£120k – £165k + Bonus',
      },
      {
        title: 'Lean / Continuous Improvement Leads',
        mandateCode: 'MFG-LEAN',
        scope:
          'Eliminating station bottlenecks, reducing non-value-added material handling, and instilling 5S visual management on the shop floor.',
        competencies: ['Value Stream Mapping', 'OEE & Takt Balancing', 'Kaizen Delivery'],
        typicalPackage: '£75k – £105k + Benefits',
      },
      {
        title: 'Supply Chain & Procurement Heads',
        mandateCode: 'MFG-SUP',
        scope:
          'Securing single-source and dual-source agreements for steel coil, structural timber, MEP components, and factory-delivered finishes.',
        competencies: ['JIT Call-Offs', 'Commodity Hedging', 'Supplier Quality'],
        typicalPackage: '£95k – £135k + Package',
      },
      {
        title: 'QA/QC Managers',
        mandateCode: 'MFG-QA',
        scope:
          'Enforcing digital golden-thread inspection gates at every bay so modules leave the factory snag-free and Building Safety Act compliant.',
        competencies: ['Golden Thread QA', 'ISO 9001 / 14001', 'Sign-Off Protocols'],
        typicalPackage: '£70k – £95k + Benefits',
      },
    ],
  },
  {
    id: 'site-delivery',
    code: 'VERT-04',
    label: 'Site Delivery & Turnkey Projects',
    shortLabel: 'Site & Turnkey',
    headline: 'High-Precision Cranage, MEP Integration & Rapid On-Site Assembly',
    summary:
      'Factory speed means nothing if foundations, cranage sequences, and riser connections slip. We recruit site and pre-construction leaders fluent in just-in-time volumetric assembly.',
    capabilities: [
      'Just-in-Time Haulage & Crane Lift Planning',
      'Sub-Millimetre Podium & Foundation Interface',
      'Rapid Vertical Riser & MEP Plug-and-Play',
      'Early Contractor Involvement (ECI) & Logistics',
    ],
    systems: ['Heavy Cranage', 'Turnkey Delivery', 'MEP Integration'],
    roles: [
      {
        title: 'Modular Project Directors',
        mandateCode: 'SITE-PD',
        scope:
          'Leading multi-million-pound residential, healthcare, education, and custodial turnkey builds from enabling works to final commissioning.',
        competencies: ['Factory-Site Sync', 'Tier-1 Interface', 'Turnkey Handover'],
        typicalPackage: '£125k – £165k + Package',
      },
      {
        title: 'Crane & Installation Managers',
        mandateCode: 'SITE-CRN',
        scope:
          'Orchestrating Appointed Person lift plans, abnormal-load road movements, and 8–14 module-per-day safe installation sequences.',
        competencies: ['CPCS Appointed Person', 'JIT Traffic Plans', 'Tolerance Sign-Off'],
        typicalPackage: '£80k – £110k + Allowance',
      },
      {
        title: 'MEP Offsite Integration Leads',
        mandateCode: 'SITE-MEP',
        scope:
          'Bridging factory-fitted bathroom/utility pods and horizontal service corridors with on-site plant rooms, testing, and commissioning.',
        competencies: ['Pre-Commissioning', 'Pod-to-Riser Stitch', 'M&E Compliance'],
        typicalPackage: '£85k – £120k + Benefits',
      },
      {
        title: 'Pre-Construction Directors',
        mandateCode: 'SITE-PRE',
        scope:
          'Qualifying site constraints early, de-risking groundworks and podium interfaces, and locking commercial programmes before manufacture.',
        competencies: ['ECI Leadership', 'Logistics Feasibility', 'Bid Conversion'],
        typicalPackage: '£125k – £160k + Bonus',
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
      'Senior Technical': '140+ Verified Specialists',
    },
    'CLT & Timber': {
      'C-Suite': '35–50 Mass & Timber Execs Mapped',
      Director: '65–90 Operations & Tech Directors',
      'Senior Technical': '115+ CNC & Timber Specialists',
    },
    'Panelised LGS': {
      'C-Suite': '40–55 Framing & MMC Execs Mapped',
      Director: '75–100 Commercial & Ops Leaders',
      'Senior Technical': '130+ Frame & DfMA Leads',
    },
    'MEP Pods': {
      'C-Suite': '30–45 Offsite MEP Execs Mapped',
      Director: '60–85 Integration & Plant Directors',
      'Senior Technical': '105+ BIM & M&E Pod Specialists',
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
  if (seniority === 'Senior Technical' && urgency !== 'Confidential Replacement') {
    searchModel = 'Dedicated Technical Sprint (Fixed-Milestone)';
  } else if (urgency === 'Factory Scale-Up' && seniority !== 'C-Suite') {
    searchModel = 'Multi-Hire Campaign Architecture';
  } else if (urgency === 'Confidential Replacement') {
    searchModel = 'Discreet Retained Replacement (NDA-First)';
  }

  let shortlistTimeline = '14 Calendar Days';
  if (seniority === 'C-Suite' && urgency === 'Confidential Replacement') {
    shortlistTimeline = '14–18 Calendar Days (NDA Dual-Track)';
  } else if (urgency === 'Project Mobilisation' && seniority === 'Senior Technical') {
    shortlistTimeline = '10–12 Calendar Days (Rapid Mobilisation)';
  } else if (urgency === 'Factory Scale-Up') {
    shortlistTimeline = '14 Days First Wave + Rolling Cohort';
  }

  const assessmentDepth =
    seniority === 'C-Suite'
      ? 'Board-Level P&L Audit + Investor/PE Referencing + 90-Day Retention SLA'
      : seniority === 'Director'
        ? 'Operational Throughput Audit + BOPAS/Commercial Vetting + Competency Dossier'
        : 'BIM/DfMA Technical Screen + Factory-Floor Walkthrough Assessment';

  const recommendedFirstStep =
    urgency === 'Confidential Replacement'
      ? '45-minute partner NDA briefing to lock target exclusions before discreet outreach.'
      : urgency === 'Factory Scale-Up'
        ? 'Facility capacity & shift-structure calibration call to sequence hiring waves.'
        : 'RIBA stage & crane-date reverse-schedule review to lock immediate shortlist targets.';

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
    placedRoles: ['Head of DfMA', 'Façade Engineer', 'Plant Director'],
    specialismId: 'dfma',
    specialismLabel: 'DfMA, Design & Engineering',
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
      'Modular Project Director',
      'Structural Engineer',
      'MEP Offsite Integration Lead',
    ],
    specialismId: 'site-delivery',
    specialismLabel: 'Site Delivery & Turnkey Projects',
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
      'Crane & Installation Manager',
      'Pre-Construction Director',
      'QA/QC Manager',
    ],
    specialismId: 'manufacturing',
    specialismLabel: 'Manufacturing & Factory Ops',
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
    title: 'Building Safety Act & Golden Thread',
    badge: 'Gateway 2 & 3 Rigor',
    summary:
      'Every senior engineering, QA/QC, and project appointment is screened for digital golden-thread compliance and full-scale fire/acoustic testing.',
    standards: [
      'HRB Gateway 2 / 3 Submissions',
      'BS EN Fire & Acoustic Dossiers',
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
    tier: 'Senior Technical & Principal',
    headline: 'Digital Thread, Certification & Production Engineering',
    description:
      'Hands-on technical leaders who lock kit-of-parts tolerances, lead CNC/BIM workflows, and manage continuous improvement on the shop floor.',
    sampleMandates: [
      'BIM / Revit LOD 400 Leads',
      'Structural & Façade Engineers',
      'R&D Certification Managers',
      'Lean / CI & QA/QC Leads',
    ],
  },
  {
    code: 'TIER-02',
    tier: 'Factory, DfMA & Project Directors',
    headline: 'Operational Command From Factory Bay to Crane Hook',
    description:
      'Heads of function and operational directors owning plant throughput, multi-storey site installation, pre-construction feasibility, and supply chain resilience.',
    sampleMandates: [
      'Plant & Factory Directors',
      'Heads of DfMA',
      'Modular Project Directors',
      'Pre-Construction & Supply Chain Heads',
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
      'Commercial & Finance Directors',
      'M&A / Growth Directors',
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
    question: 'How quickly can Talent Partners deliver a calibrated shortlist?',
    answer:
      'Following Stage 01 Brief Calibration, most Director and Senior Technical shortlists are delivered within 14 calendar days—complete with structured Executive Assessment Dossiers covering production metrics, DfMA fluency, and accreditation track record. Confidential C-Suite dual-track searches typically deliver within 14–18 days.',
  },
  {
    code: 'FAQ-05',
    question: 'Can you recruit Lean manufacturing leaders from automotive or aerospace into modular factories?',
    answer:
      'Yes. We actively bridge precision automotive, aerospace, and automated joinery talent into offsite construction—pairing their OEE and takt-time rigor with MMC-literate DfMA and commercial leadership so shop-floor discipline translates into profitable project delivery.',
  },
];


