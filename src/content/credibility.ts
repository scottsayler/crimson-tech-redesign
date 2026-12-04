export type CredentialStat = {
  value: string;
  label: string;
  detail: string;
};

export type MethodologyStep = {
  number: string;
  title: string;
  prose: {
    observation: string;
    whyItMatters: string;
    recommendation: string;
  };
  deliverables: string[];
};

export const credentialStats: CredentialStat[] = [
  {
    value: "20+",
    label: "Years in enterprise technology",
    detail: "Enterprise technology, including contact center and cloud communications",
  },
  {
    value: "100+",
    label: "Cloud migrations supported",
    detail:
      "UCaaS, CCaaS, and carrier migrations",
  },
  {
    value: "Contact center",
    label: "Communications and CX",
    detail:
      "Enterprise contact center, cloud communications, customer experience, and technology transformation",
  },
  {
    value: "Independent",
    label: "Vendor-neutral recommendations",
    detail: "Provider compensation does not influence vendor recommendations",
  },
];

export const professionalExperience = [
  "20+ years in enterprise technology.",
  "100+ cloud migrations across UCaaS, CCaaS, and carrier environments.",
  "Enterprise contact center, cloud communications, customer experience, and technology transformation.",
] as const;

export const methodologySteps: MethodologyStep[] = [
  {
    number: "01",
    title: "Assess",
    prose: {
      observation:
        "Strong evaluations begin with an accurate picture of current platforms, contracts, integrations, and operational constraints.",
      whyItMatters:
        "Missing current-state detail leads to unrealistic timelines and avoidable migration risk.",
      recommendation:
        "Complete a current-state inventory and stakeholder interviews before engaging finalists.",
    },
    deliverables: [
      "Platform, carrier, and contract inventory",
      "Stakeholder interviews across IT, operations, and finance",
      "Prioritized gap list tied to business impact",
    ],
  },
  {
    number: "02",
    title: "Clarify",
    prose: {
      observation:
        "Teams often enter vendor demos without shared success criteria or weighted decision criteria.",
      whyItMatters:
        "Without alignment, evaluations drift toward preference and presentation quality instead of fit.",
      recommendation:
        "Publish requirements and a scoring model approved by decision stakeholders.",
    },
    deliverables: [
      "Signed requirements document",
      "Weighted scoring matrix",
      "Aligned scope, budget, and timeline",
    ],
  },
  {
    number: "03",
    title: "Design",
    prose: {
      observation:
        "Shortlists are most reliable when they are tied to integration, compliance, and operating requirements rather than feature breadth.",
      whyItMatters:
        "A weak shortlist increases implementation rework and contract change orders later.",
      recommendation:
        "Select finalists based on documented fit and build a phased migration plan with rollback options.",
    },
    deliverables: [
      "Finalist shortlist with fit rationale",
      "Phased migration roadmap",
      "TCO model including implementation effort",
    ],
  },
  {
    number: "04",
    title: "Execute",
    prose: {
      observation:
        "Contract terms, implementation scope, and adoption planning determine whether a good platform choice succeeds in production.",
      whyItMatters:
        "Weak contract guardrails and unclear cutover ownership are common causes of post-signature delays.",
      recommendation:
        "Facilitate scenario-based demos, review contract terms, and finalize a go-live adoption plan.",
    },
    deliverables: [
      "Scenario-based demo facilitation",
      "Contract and SLA review notes",
      "Go-live checklist and adoption plan",
    ],
  },
];

export const founderProfile = {
  name: "Scott Sayler",
  title: "Managing Partner",
  prose: {
    observation:
      "20+ years in enterprise technology, spanning contact center operations, cloud communications, and technology transformation.",
    whyItMatters:
      "Platform decisions affect daily operations for years, so the work requires production experience as well as evaluation experience.",
    recommendation:
      "Advisory recommendations and consulting engagements are led from requirements through delivery planning.",
  },
  credentials: professionalExperience,
  href: "/about",
} as const;

export const engagementStandards = [
  {
    title: "Principal-led engagements",
    prose: {
      observation:
        "Large technology decisions benefit when the lead advisor stays involved from requirements through implementation planning.",
      whyItMatters:
        "Continuity reduces rework and keeps decision context intact across stakeholders.",
      recommendation:
        "The same lead stays with the engagement from evaluation design through finalist scoring and transition planning.",
    },
  },
  {
    title: "Decision-ready deliverables",
    prose: {
      observation:
        "Executive teams need concise artifacts they can use in approval meetings, not broad strategy documents.",
      whyItMatters:
        "Clear deliverables accelerate governance decisions and reduce project delay.",
      recommendation:
        "Use scoring matrices, shortlist rationale, migration timelines, and TCO summaries as decision inputs.",
    },
  },
  {
    title: "Scenario-based demos",
    prose: {
      observation:
        "Generic demos rarely reveal integration, compliance, and workflow constraints that appear in production.",
      whyItMatters:
        "Scenario testing improves confidence in finalist selection and reduces post-selection surprises.",
      recommendation:
        "Run demos using your call flows, store layouts, and compliance requirements.",
    },
  },
  {
    title: "Support through go-live",
    prose: {
      observation:
        "Many platform issues surface during cutover, training, and the first weeks of production use.",
      whyItMatters:
        "Early production support determines whether adoption targets are met on time.",
      recommendation:
        "Stay engaged through cutover planning, launch support, and initial production stabilization.",
    },
  },
];

export const aboutWhatWeAre = {
  observation:
    "Crimson Technology is an independent consulting and advisory firm with two practices: Technology Advisory and Enterprise Consulting.",
  whyItMatters:
    "Advisory recommendations and fee-based delivery work answer different questions, and they are compensated differently.",
  recommendation:
    "Choose advisory when you need an independent recommendation. Choose enterprise consulting when you need architecture, analysis, or delivery support.",
} as const;

export const advisoryCompensation =
  "Technology Advisory provides independent recommendations. Compensation may come from a provider-funded arrangement after a client selects a solution, or from a direct client fee. Provider compensation does not influence vendor recommendations.";

export const consultingCompensation =
  "Enterprise Consulting is fee-based professional services. Work is delivered through hourly consulting, project-based engagements, or subcontracting agreements.";

/** Advisory-only compensation statement. Enterprise consulting is not provider-funded. */
export const engagementFunding = advisoryCompensation;

export const engagementFundingFaq = [
  {
    question: "How is Technology Advisory compensated?",
    answer: advisoryCompensation,
  },
  {
    question: "How is Enterprise Consulting compensated?",
    answer: consultingCompensation,
  },
  {
    question: "Does provider compensation affect vendor recommendations?",
    answer:
      "No. Advisory recommendations are based on documented business and technical requirements established before vendors are evaluated. Provider compensation does not influence which vendor is recommended.",
  },
] as const;

export const independencePrimaryStatement =
  "Independent recommendations in advisory. Fee-based delivery in enterprise consulting.";

export const originStory = {
  observation:
    "Crimson Technology was founded after repeated platform decisions made on demos, signed without contract review, and corrected only after go-live.",
  whyItMatters:
    "Late discovery of integration and contract issues creates avoidable cost and operational disruption.",
  recommendation:
    "Run evaluations with requirements, scenario testing, and contract review completed before signature.",
} as const;

export const engagementModels = [
  {
    practice: "Technology Advisory",
    title: "Independent Advisory",
    description:
      "Technology strategy, assessments, vendor evaluation, and commercial guidance. Compensation is a provider-funded arrangement after selection, or a direct client fee.",
  },
  {
    practice: "Enterprise Consulting",
    title: "Embedded Consulting",
    description:
      "Fee-based expertise integrated into an existing enterprise team or technology initiative.",
  },
  {
    practice: "Enterprise Consulting",
    title: "Project-Based Consulting",
    description:
      "Fee-based work on a defined initiative, with agreed deliverables, scope, and timeline.",
  },
  {
    practice: "Enterprise Consulting",
    title: "Consulting Partnerships",
    description:
      "Fee-based subcontracting and delivery partnerships with consulting firms, systems integrators, and professional services organizations.",
  },
] as const;

export const independenceProof = [
  "Requirements documented before vendors are evaluated",
  "Recommendations based on documented business and technical criteria",
  "Provider compensation does not influence vendor recommendations",
  "Enterprise consulting is fee-based and separate from advisory compensation",
];
