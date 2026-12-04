export type ConsultingCapability = {
  title: string;
  items: readonly string[];
};

export const enterpriseConsultingHero = {
  eyebrow: "Enterprise Consulting",
  title: "Enterprise expertise. Practical execution.",
  introduction:
    "Crimson Technology provides specialized consulting expertise across enterprise technology, contact center transformation, business systems, AI, and technology delivery. We work directly with organizations and alongside consulting partners to support complex initiatives from requirements and architecture through implementation and operational readiness.",
} as const;

export const consultingCapabilities: ConsultingCapability[] = [
  {
    title: "Solution Architecture",
    items: [
      "Contact center and CCaaS architecture",
      "IVR and conversational experience design",
      "Routing and workflow design",
      "CRM and enterprise system integrations",
      "Cloud communications architecture",
      "Migration and modernization planning",
    ],
  },
  {
    title: "Business Systems Analysis",
    items: [
      "Business and technical requirements",
      "Discovery and workshops",
      "Current-state and future-state process mapping",
      "Functional specifications",
      "User stories and acceptance criteria",
      "User acceptance testing",
    ],
  },
  {
    title: "Technical Product Management",
    items: [
      "Product strategy and roadmaps",
      "Requirements prioritization",
      "Backlog management",
      "Cross-functional delivery coordination",
      "Product acceptance and validation",
      "Operational readiness",
    ],
  },
  {
    title: "Enterprise AI and Intelligent Automation",
    items: [
      "Conversational AI strategy",
      "AI workflow assessment",
      "AI output evaluation and quality assurance",
      "Human-in-the-loop workflow design",
      "Knowledge and data readiness",
      "AI governance and operational guardrails",
    ],
  },
  {
    title: "Technology Transformation and Delivery",
    items: [
      "Enterprise modernization",
      "Cloud migration planning",
      "Implementation coordination",
      "Integration requirements",
      "Testing and cutover readiness",
      "Operational stabilization",
    ],
  },
  {
    title: "Customer Experience and Service Operations",
    items: [
      "Customer journey optimization",
      "Enterprise SaaS customer success",
      "Customer onboarding and adoption",
      "Service workflow optimization",
      "Contact center operational strategy",
      "Customer lifecycle management",
    ],
  },
];

export const consultingPartnerships = [
  "Direct enterprise consulting engagements",
  "Corp-to-corp (C2C) subcontracting",
  "Systems integrator delivery teams",
  "Professional services organizations",
  "Embedded enterprise consulting",
  "Project-based delivery",
] as const;

export const technologyDomains = [
  "Contact center and customer experience",
  "Enterprise AI and intelligent automation",
  "Cloud communications and connectivity",
  "Business systems and integrations",
  "Technology transformation and delivery",
] as const;
