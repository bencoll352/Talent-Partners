import type { SectorOption } from './siteData';

export type InsightCategory =
  | 'Market Trends'
  | 'Modular & Offsite'
  | 'Compliance & BSA'
  | 'Talent Strategy';

export const INSIGHT_CATEGORIES: Array<'All' | InsightCategory> = [
  'All',
  'Market Trends',
  'Modular & Offsite',
  'Compliance & BSA',
  'Talent Strategy',
];

export interface InsightSectionBlock {
  heading: string;
  body: string[];
}

export interface InsightReport {
  slug: string;
  category: InsightCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  sectorFocus: SectorOption;
  keyTakeaways: string[];
  sections: InsightSectionBlock[];
}

export interface InsightArticle {
  slug: string;
  category: InsightCategory;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  imageSrc: string;
  imageAlt: string;
  sectorFocus: SectorOption;
  keyTakeaways: string[];
  sections: InsightSectionBlock[];
}

export const FEATURED_REPORTS: InsightReport[] = [
  {
    slug: 'uk-modular-offsite-salary-benchmark-2026',
    category: 'Market Trends',
    title: '2026 UK Modular & Offsite Leadership Salary & Day-Rate Benchmark',
    excerpt:
      'Audited compensation data covering Plant Directors, Heads of DfMA, Offsite Commercial Leads, BOPAS QA/QC specialists, and day-rate AP crane supervisors across UK factories and sites.',
    date: 'June 2026',
    readTime: '6 min read',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'Plant Directors with proven multi-shift OEE expansion now command £115k–£165k base plus throughput bonus.',
      'Heads of DfMA able to enforce RIBA Stage 3–4 freeze gates sit among the scarcest permanent hires in UK MMC.',
      'Day-rate CPCS Appointed Persons and SMSTS Modular Site Managers see peak summer demand at £375–£500/day.',
    ],
    sections: [
      {
        heading: 'Executive & Factory Compensation Shifts',
        body: [
          'Across Category 1 volumetric and Category 2 panelised manufacturers, boards have moved away from inflated fixed salaries in favour of throughput-linked bonuses and EBITDA-gated LTIPs. Operational directors who have previously scaled automated lines from single-shift output to multi-shift cadence hold a 15–20% total package premium over traditional contracting transfers.',
          'Investors and private equity sponsors are scrutinising factory-to-site vesting schedules more closely than ever, placing high value on Commercial Directors capable of structuring JCT/NEC stage payments alongside factory fabrication milestones.',
        ],
      },
      {
        heading: 'DfMA & Digital Engineering Scarcity',
        body: [
          'Late design changes remain the primary margin leak in UK offsite manufacturing. Demand for Revit LOD 400 BIM Managers and Heads of DfMA who enforce standardised kit-of-parts architecture outpaces supply across the Midlands, North West, and South East hubs.',
        ],
      },
      {
        heading: 'Temporary & Contract Installation Rates',
        body: [
          'Because school, healthcare, and custodial programmes cluster crane windows around summer and half-term shuts, accredited temporary Modular Site Managers (SMSTS) and CPCS Appointed Persons remain critical variable-overhead assets mobilised within 3–7 days.',
        ],
      },
    ],
  },
  {
    slug: 'building-safety-act-gateway-2-golden-thread-report',
    category: 'Compliance & BSA',
    title:
      'Building Safety Act Gateway 2 & The Golden Thread: Leadership Imperatives for 2026',
    excerpt:
      'How Gateway 2 approvals, pre-construction design freezes, and the October 2026 Building Safety Levy are reshaping senior Design, QA/QC, and Commercial hiring across UK build programmes.',
    date: 'May 2026',
    readTime: '7 min read',
    sectorFocus: 'Main Contracting (Commercial / Residential)',
    keyTakeaways: [
      'Gateway 2 requires complete technical sign-off before piling starts—making early-stage Design Managers essential.',
      'Factory-controlled QA/QC teams provide natural Golden Thread traceability that satisfies lenders and regulators.',
      'Both main contractors and offsite suppliers are formalising BSA Principal Designer and QA competence checks.',
    ],
    sections: [
      {
        heading: 'The Gateway 2 Pre-Construction Reality',
        body: [
          'Higher-Risk Building (HRB) approvals under the Building Safety Regulator have eliminated the old practice of solving façade and fire-stopping interfaces halfway through frame erection. Pre-Construction Directors and Design Managers must now compile complete Gateway 2 technical packs prior to site start.',
          'Main contractors are actively headhunting technical leaders with audited experience navigating Building Safety Regulator submissions on residential BTR, student accommodation, and healthcare towers.',
        ],
      },
      {
        heading: 'Why Offsite Fits the Golden Thread Mandate',
        body: [
          'Category 1 and Category 2 manufacturing facilities generate auditable fire-stop, structural, and airtightness records station by station before modules ever leave the loading bay. Senior QA/QC Managers holding BOPAS and NHBC Accepts credentials are becoming strategic boardroom advisers rather than back-office inspectors.',
        ],
      },
    ],
  },
  {
    slug: 'bridging-uk-construction-skills-gap-perm-vs-temp',
    category: 'Talent Strategy',
    title:
      'Bridging the 200,000-Worker UK Construction Skills Gap: Permanent Search vs. 3–7 Day Mobilisation',
    excerpt:
      'Practical workforce planning for regional main contractors, civil engineers, and modular producers balancing permanent core leadership against peak programme delivery spikes.',
    date: 'April 2026',
    readTime: '5 min read',
    sectorFocus: 'Civil Engineering & Infrastructure',
    keyTakeaways: [
      'CITB forecasts point to over 200,000 additional workers needed by 2030 alongside accelerating senior retirements.',
      'Combining retained permanent core leadership with rapid 3–7 day temporary site cover prevents fixed overhead bloat.',
      'Direct passive headhunting outperforms job-board advertising on Director, Senior QS, and Estimator appointments.',
    ],
    sections: [
      {
        heading: 'Protecting Core Margin Without Carrying Idle Overhead',
        body: [
          'Tier-1 and regional contractors face uneven award timing across two-stage tenders, public frameworks, and infrastructure lots. Carrying excessive permanent bench cost between starts compresses net margin—yet arriving on site short of SMSTS Site Managers or NEC4 Quantity Surveyors derails programme.',
          'High-performing directors increasingly anchor permanent P&L, Commercial, and Pre-Construction posts via retained direct search while flexing temporary Project Managers, Civils Agents, and MEP Commissioning leads around live milestone peaks.',
        ],
      },
      {
        heading: 'Why Job Adverts Fail at Senior Level',
        body: [
          'The highest-calibre Commercial Directors, Chief Estimators, and Plant Directors are actively delivering live programmes and factories—they do not browse open adverts. Partner-led market mapping under written off-limits protection remains the fastest route to calibrated shortlists in 14 days.',
        ],
      },
    ],
  },
];

export const INDUSTRY_ARTICLES: InsightArticle[] = [
  {
    slug: 'uk-major-infrastructure-pipeline-2026-civils-hiring',
    category: 'Market Trends',
    title:
      'UK Major Infrastructure Pipeline 2026: How HS2, Sizewell C & NHP Are Reshaping Senior Civils Hiring',
    excerpt:
      'From multi-pier viaduct works and nuclear civil anchors to New Hospital Programme packages, major infrastructure is drawing top Project Directors, NEC4 QSs, and Civils Agents out of regional contracting.',
    date: 'June 18, 2026',
    readTime: '5 min read',
    imageSrc: '/images/insights-infrastructure.jpg',
    imageAlt:
      'UK civil engineering viaduct piers, mobile cranes, and steel reinforcement concrete works',
    sectorFocus: 'Civil Engineering & Infrastructure',
    keyTakeaways: [
      'Long-term nuclear, energy, and rail civil frameworks lock experienced NEC4 engineers into multi-year programmes.',
      'Regional main contractors must sharpen retention and two-stage pre-construction packages to defend commercial talent.',
      'Targeted passive mapping across adjacent heavy civil sectors uncovers under-tapped Agents and Project Directors.',
    ],
    sections: [
      {
        heading: 'Mega-Projects Acting as Talent Magnets',
        body: [
          'As Sizewell C ramps workforce numbers past peak mobilisation milestones and Midlands rail approaches, utilities, and water investment programmes (AMP8) accelerate, demand for NEC4 Commercial Managers, Earthworks Agents, and Temporary Works Coordinators has intensified nationwide.',
          'Because major infrastructure frameworks offer multi-year stability and structured career tracks, regional commercial and civil contractors cannot rely on inbound applications to fill critical Project Director or Senior Quantity Surveyor seats.',
        ],
      },
      {
        heading: 'Winning Scarce Civils & NEC4 Talent',
        body: [
          'Contractors securing their share of talent lead with programme certainty, clear autonomous P&L scope, and transparent bonus structures—using direct headhunting to engage passive candidates completing regional frameworks rather than competing exclusively on day rates.',
        ],
      },
    ],
  },
  {
    slug: 'bsa-gateway-2-bottlenecks-offsite-lender-approval',
    category: 'Compliance & BSA',
    title:
      'Building Safety Act Gateway 2 Bottlenecks: Why Factory-Built Offsite Systems Are Winning Lender Approval',
    excerpt:
      'While traditional sites wrestle with incomplete late-stage design changes, volumetric and panelised offsite systems generate digital compliance evidence organically during factory assembly.',
    date: 'June 10, 2026',
    readTime: '4 min read',
    imageSrc: '/images/modular-hero-pavilion.jpg',
    imageAlt:
      'Completed volumetric modular building demonstrating repeatable offsite manufacturing quality',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'Pre-engineered standard product platforms shorten Gateway 2 technical submission lead times.',
      'Digital golden-thread documentation reduces lender and insurer friction across BTR and public estates.',
      'BIM LOD 400 and BOPAS competence are critical hiring benchmarks for Modular Design Directors.',
    ],
    sections: [
      {
        heading: 'Repeatable Proof Over Ad-Hoc Site Remediation',
        body: [
          'Gateway 2 demands full up-front clarity across fire compartmentation, structural stability, and facade junctions before construction begins. Volumetric Category 1 and Panelised Category 2 systems rely on repeatable factory details already stress-tested across BOPAS and NHBC Accepts audits.',
          'Developers and institutional funders increasingly view this controlled quality trail as decisive risk mitigation—accelerating mandates for experienced Technical Directors and BIM Leads who bridge architectural intent with factory CNC production files.',
        ],
      },
    ],
  },
  {
    slug: 'scaling-volumetric-plants-single-line-to-multi-shift',
    category: 'Modular & Offsite',
    title:
      'From Single-Line Factory to Multi-Shift Throughput: The Operations Directors Scaling UK Volumetric Plants',
    excerpt:
      'Scaling an offsite facility requires automotive-grade takt discipline balanced with construction commercial realism—here is what separates leaders who hit weekly dispatch targets.',
    date: 'May 29, 2026',
    readTime: '5 min read',
    imageSrc: '/images/talent-crane-blocks.webp',
    imageAlt:
      'Crane assembling structured team blocks representing building modular factory and leadership capacity',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'Multi-shift factory expansion fails without synchronised component kitting and design freeze discipline.',
      'Plant Directors combining lean OEE metrics with construction handover literacy drive the highest retention.',
      'Supply chain heads must align timber, steel coil, and prefabricated pod lead times directly to bay cadence.',
    ],
    sections: [
      {
        heading: 'Why Factory Cadence Breaks Down During Scale-Up',
        body: [
          'Doubling headcount on a factory floor without restructuring station tact times and material kitting simply creates costly work-in-progress bottlenecks in the dispatch yard.',
          'When Talent Partners audits shortlist candidates for Plant Director or Continuous Improvement Lead mandates, we test verifiable gains in station throughput, first-time-right QA sign-off, and collaboration with commercial vesting schedules.',
        ],
      },
    ],
  },
  {
    slug: 'two-stage-pcsa-margin-protection-chief-estimators',
    category: 'Market Trends',
    title:
      'Two-Stage PCSA & Margin Protection: Why Contractors Are Competing Hard for Chief Estimators',
    excerpt:
      'Cost volatility and selective client funding have turned early pre-construction advice and accurate two-stage risk pricing into a main contractor’s sharpest margin defence.',
    date: 'May 21, 2026',
    readTime: '4 min read',
    imageSrc: '/images/construction-site.webp',
    imageAlt:
      'Multi-storey commercial construction site with tower cranes and concrete delivery truck',
    sectorFocus: 'Main Contracting (Commercial / Residential)',
    keyTakeaways: [
      'Pre-Construction Directors and Chief Estimators shape bid selectivity long before contracts are signed.',
      'Value engineering during PCSA stages protects contractor profitability and client viability.',
      'Demand for experienced senior estimators spans commercial, healthcare, education, and BTR schemes.',
    ],
    sections: [
      {
        heading: 'Winning Viable Margin Under PCSA Scrutiny',
        body: [
          'Contractors that thrived through recent supply-chain shocks share one trait: ruthless selectivity at Stage 1 and forensic first-principles cost planning throughout Pre-Construction Services Agreements (PCSAs).',
          'Securing a high-calibre Pre-Construction Director or Lead Estimator capable of challenging M&E assumptions and unlocking robust buildability sequences frequently delivers a stronger balance-sheet impact than chasing top-line turnover.',
        ],
      },
    ],
  },
  {
    slug: 'passive-construction-directors-direct-headhunting',
    category: 'Talent Strategy',
    title:
      'Why Passive Construction Directors Rarely Answer Job Adverts—And How Direct Headhunting Secures Them',
    excerpt:
      'High-performing Managing, Commercial, and Operations Directors are deeply embedded in active schemes. Waiting for inbound job-board CVs leaves boards choosing from a narrow active minority.',
    date: 'May 12, 2026',
    readTime: '4 min read',
    imageSrc: '/images/hero-recruitment.webp',
    imageAlt:
      'Construction and modular site leaders shaking hands in high-visibility gear',
    sectorFocus: 'Main Contracting (Commercial / Residential)',
    keyTakeaways: [
      'Over 80% of senior P&L and commercial placements originate from direct, confidential headhunting outreach.',
      'Written One Organisation Per Sector exclusivity removes competitor conflicts and protects confidential succession.',
      'Peer-level technical vetting before client interviews delivers our 96% 12-month retention benchmark.',
    ],
    sections: [
      {
        heading: 'The Passive Talent Reality Across Built Environment Leadership',
        body: [
          'Directors delivering clean CVRs, safe programmes, or profitable factory bays rarely publish their CVs online. Engaging them requires discreet, research-backed peer conversations grounded in real commercial metrics rather than generic template messages.',
        ],
      },
    ],
  },
  {
    slug: 'building-safety-levy-bopas-nhbc-qa-competence',
    category: 'Compliance & BSA',
    title:
      'Building Safety Levy & Approved Document B: Raising QA/QC, BOPAS & NHBC Competence Across Delivery Teams',
    excerpt:
      'Ahead of the October 2026 Building Safety Levy, developers and offsite builders are upgrading quality assurance sign-off and fire-safety documentation across every build tier.',
    date: 'April 30, 2026',
    readTime: '5 min read',
    imageSrc: '/images/talent-hardhat-select.webp',
    imageAlt:
      'Careful candidate selection placing a safety hard hat representing compliance and quality vetting',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'New levy cost pressures leave zero margin for fire-stopping or facade snagging rework at handover.',
      'Both traditional site QA Managers and factory BOPAS/NHBC compliance leads see rising board-level visibility.',
      'Golden-thread digital handover records must integrate MEP, passive fire, and structural sign-offs cleanly.',
    ],
    sections: [
      {
        heading: 'Turning Compliance Into Viability Protection',
        body: [
          'With residential developers factoring the October 2026 Building Safety Levy into development appraisals, eliminating post-completion defects is paramount. Strong QA/QC Managers and Clerk of Works specialists prevent rework long before practical completion.',
        ],
      },
    ],
  },
  {
    slug: 'turnkey-modular-installation-cpcs-stgo-site-leads',
    category: 'Modular & Offsite',
    title:
      'Turnkey Modular Installation: Securing Accredited CPCS Appointed Persons, STGO Logistics & SMSTS Site Leads',
    excerpt:
      'The highest-risk 72 hours of any offsite project happen between factory gate dispatch and heavy crane module landing—requiring battle-tested installation specialists.',
    date: 'April 19, 2026',
    readTime: '4 min read',
    imageSrc: '/images/insights-infrastructure.jpg',
    imageAlt:
      'Heavy crane lifting operations across a complex UK modular and civil installation site',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'STGO abnormal-load notifications and marshalling yards must synchronise down to the hour with crane hook time.',
      'CPCS Appointed Persons and Modular Site Managers prevent costly weather and podium-tolerance delays.',
      'Rapid 3–7 day temporary mobilisation enables offsite producers to scale site teams for school and health clusters.',
    ],
    sections: [
      {
        heading: 'Where Factory Precision Meets Live Site Conditions',
        body: [
          'Even impeccably manufactured volumetric modules will slip on programme if podium holding-down bolts, crane outrigger pads, or police abnormal-load escorts are poorly coordinated. Specialist Modular Site Managers and CPCS Appointed Persons protect both safety and speed.',
        ],
      },
    ],
  },
  {
    slug: 'permanent-core-vs-rapid-temporary-site-cover',
    category: 'Talent Strategy',
    title:
      'Permanent Core vs. 3–7 Day Temporary Cover: Protecting Programme Milestones Without Fixed Overhead Bloat',
    excerpt:
      'How agile main contractors and modular manufacturers blend retained executive search with pre-vetted freelance QSs, SMSTS Site Managers, and MEP Commissioners.',
    date: 'April 08, 2026',
    readTime: '4 min read',
    imageSrc: '/images/construction-site.webp',
    imageAlt:
      'Construction tower cranes on an active UK commercial and residential build site',
    sectorFocus: 'Main Contracting (Commercial / Residential)',
    keyTakeaways: [
      'Dedicated permanent hires anchor commercial continuity, client frameworks, and culture.',
      'Temporary/contract specialists plug urgent leave gaps, holiday shuts, and peak commissioning phases in 3–7 days.',
      'Using one specialist consultancy for both preserves consistent vetting across RICS, MCIOB, and SMSTS tickets.',
    ],
    sections: [
      {
        heading: 'A Unified Workforce Strategy for Cyclic Pipelines',
        body: [
          'Contractors that maintain a lean, high-calibre permanent core—supported by a trusted bench of proven freelance Senior QSs, Black Card Site Managers, and MEP Project Managers—protect margin in quiet quarters while mobilising decisively on new awards.',
        ],
      },
    ],
  },
  {
    slug: 'public-sector-frameworks-schools-healthcare-mmc',
    category: 'Market Trends',
    title:
      'Public Sector Frameworks & 1.5 Million Homes: Why Schools, Healthcare & BTR Are Standardising MMC',
    excerpt:
      'Government housing targets and Department for Education / NHS decarbonisation mandates continue driving long-term demand for repeatable panelised and volumetric delivery.',
    date: 'March 25, 2026',
    readTime: '5 min read',
    imageSrc: '/images/talent-crane-blocks.webp',
    imageAlt:
      'Crane lifting building blocks symbolising public framework growth across modular and construction teams',
    sectorFocus: 'Modular & Volumetric Offsite',
    keyTakeaways: [
      'Education and clinical healthcare frameworks reward standardised net-zero-in-operation offsite designs.',
      'Maturing MMC operators focus on repeatable balanced order books across public frameworks and affordable housing.',
      'Framework Bid Directors fluent in both traditional D&B and MMC evaluation matrices command strong demand.',
    ],
    sections: [
      {
        heading: 'Sustainability & Programme Predictability on Public Estates',
        body: [
          'Tight carbon-reduction targets and constrained school holiday build windows continue to favour hybrid and volumetric MMC systems on public estates—creating steady recruitment demand for Framework Leads, Pre-Construction Directors, and MEP design coordinators.',
        ],
      },
    ],
  },
  {
    slug: 'security-cleared-estates-bpss-sc-construction-staffing',
    category: 'Compliance & BSA',
    title:
      'Security-Cleared Estates (BPSS & SC): Staffing Defence, Custodial & Government Construction Programmes',
    excerpt:
      'Delivering MoD, Ministry of Justice, and critical national infrastructure upgrades demands project and site leaders who already hold current clearances and Tier-1 audit discipline.',
    date: 'March 14, 2026',
    readTime: '4 min read',
    imageSrc: '/images/hero-recruitment.webp',
    imageAlt:
      'Security-cleared project and site management leadership on a regulated UK construction scheme',
    sectorFocus: 'Civil Engineering & Infrastructure',
    keyTakeaways: [
      'Waiting weeks for fresh clearance approvals can delay live enabling works on defence and custodial programmes.',
      'Pre-vetting live BPSS and SC-cleared Site Managers, Contracts Managers, and QSs accelerates mobilisation.',
      'Confidentiality around secure-estate expansion mandates demands discreet non-public headhunting.',
    ],
    sections: [
      {
        heading: 'Clearance Readiness as a Programme Critical Path',
        body: [
          'Across custodial modular expansion blocks and defence infrastructure refurbishments, holding active BPSS or SC security clearance alongside SMSTS and CSCS Black Card accreditation is mandatory from day one on site. Partner-maintained talent pools keep secure schemes moving on schedule.',
        ],
      },
    ],
  },
];

export type ResolvedInsight =
  | { type: 'report'; item: InsightReport }
  | { type: 'article'; item: InsightArticle };

export function findInsightBySlug(slug: string): ResolvedInsight | null {
  const report = FEATURED_REPORTS.find((r) => r.slug === slug);
  if (report) return { type: 'report', item: report };
  const article = INDUSTRY_ARTICLES.find((a) => a.slug === slug);
  if (article) return { type: 'article', item: article };
  return null;
}

export function getCategoryPillClasses(category: InsightCategory): string {
  switch (category) {
    case 'Market Trends':
      return 'bg-[#009DA5]/15 text-[#38C6CE] border-[#009DA5]/35';
    case 'Modular & Offsite':
      return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/35';
    case 'Compliance & BSA':
      return 'bg-amber-500/15 text-amber-300 border-amber-500/35';
    case 'Talent Strategy':
      return 'bg-sky-500/15 text-sky-300 border-sky-500/35';
  }
}
