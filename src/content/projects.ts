import type { AdvisorProse } from "./prose";
import { proseToText } from "./prose";

export type ProjectClassification =
  | "crimson-engagement"
  | "prior-experience"
  | "independent-project";

export type ProjectStatus = "published" | "draft";

export type Project = {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  prose: AdvisorProse;
  description: string;
  highlights: string[];
  outcomes?: string[];
  externalUrl?: string;
  featured?: boolean;
  /** Omitted on live pages until classification is confirmed. */
  classification?: ProjectClassification;
  /** Draft records are excluded from routes, listings, and the sitemap. */
  status?: ProjectStatus;
  /**
   * Review flag for published case studies whose classification, attribution,
   * and outcomes are not confirmed. Not rendered.
   */
  needsConfirmation?: boolean;
  role?: string;
  architecture?: string;
  technologies?: string[];
  deliverables?: string[];
  capabilities?: string[];
  /** Applied when a lab or prototype is published. */
  label?: "Lab" | "Prototype";
};

function project(
  data: Omit<Project, "description"> & { prose: AdvisorProse },
): Project {
  return { ...data, description: proseToText(data.prose) };
}

export const projects: Project[] = [
  project({
    slug: "cfbverdict",
    title: "CFBVerdict",
    category: "Digital Product",
    shortDescription:
      "A live sports analytics platform built to demonstrate end-to-end product delivery.",
    prose: {
      observation:
        "CFBVerdict was developed as a production platform with its own data pipeline, analytics layer, and customer-facing application.",
      whyItMatters:
        "Live product delivery demonstrates implementation capability beyond advisory deliverables.",
      recommendation:
        "Use CFBVerdict as a reference point for architecture discipline and production execution approach.",
    },
    highlights: [
      "Product strategy and positioning defined before build",
      "Data architecture built for production ingestion volumes",
      "Customer-facing application deployed and operating",
      "Architecture and production operations owned in-house",
    ],
    outcomes: [
      "Live platform at cfbverdict.com with active users",
      "End-to-end pipeline from ingestion to analytics and UI",
      "Demonstrated advisory-to-execution capability",
    ],
    externalUrl: "https://cfbverdict.com",
    featured: true,
  }),
  project({
    needsConfirmation: true,
    slug: "vendor-evaluation-advisory",
    title: "Multi-Location Vendor Evaluation",
    category: "Advisory Engagement",
    shortDescription:
      "UCaaS selection aligned between IT and operations for a multi-location operator.",
    prose: {
      observation:
        "The client had three UCaaS proposals and different priorities between IT and operations teams.",
      whyItMatters:
        "Without a shared decision framework, renewal deadlines increase selection risk and internal conflict.",
      recommendation:
        "Adopt a weighted scoring model and select the platform with the strongest integration fit.",
    },
    highlights: [
      "Requirements approved by IT and operations before demos",
      "Demo scripts based on real call flows",
      "Weighted scoring tied to operational priorities",
      "Contract review for renewal and services terms",
    ],
    outcomes: [
      "Finalist list reduced from five to two in six weeks",
      "Scoring model adopted for future evaluations",
      "Platform selected on CRM integration fit",
    ],
  }),
  project({
    needsConfirmation: true,
    slug: "contact-center-transformation",
    title: "Contact Center Transformation",
    category: "CX Transformation",
    shortDescription:
      "Legacy ACD to CCaaS migration planned to protect peak-period service levels.",
    prose: {
      observation:
        "The contact center was operating on legacy ACD and WFM tools while evaluating multiple CCaaS options.",
      whyItMatters:
        "A direct cutover during peak season would have created service disruption and agent instability.",
      recommendation:
        "Execute a phased migration plan based on agent desktop fit and pre-contract WFM integration scope.",
    },
    highlights: [
      "Operational assessment focused on agent workflow friction",
      "CCaaS shortlist based on desktop and WFM integration",
      "Phased cutover windows with rollback planning",
      "WFM requirements included before contract execution",
    ],
    outcomes: [
      "Vendor list narrowed from five to two using fit scoring",
      "Migration schedule aligned to low-risk operational windows",
      "WFM integration scope defined in contract terms",
    ],
  }),
  project({
    needsConfirmation: true,
    slug: "ai-workflow-modernization",
    title: "Banking AI Advisory",
    category: "Financial Services",
    shortDescription:
      "AI program refocused from multiple pilots to one production workflow for a credit union contact center.",
    prose: {
      observation:
        "A credit union had four AI initiatives in motion, but none met compliance criteria for production deployment.",
      whyItMatters:
        "Continued pilot expansion would increase cost without improving agent or member outcomes.",
      recommendation:
        "Prioritize contact center transcription and workflow automation with a governance model approved by leadership.",
    },
    highlights: [
      "Pilot portfolio reviewed for usage and feasibility",
      "Use cases prioritized by impact and approval path",
      "Governance framework approved by legal and compliance",
      "First production workflow launched within engagement timeline",
    ],
    outcomes: [
      "Pilot scope reduced and reprioritized",
      "Governance model adopted for future AI initiatives",
      "After-call summarization deployed for contact center agents",
    ],
  }),
  project({
    status: "draft",
    slug: "amazon-connect-architecture-lab",
    title: "Amazon Connect contact center architecture lab",
    category: "Lab",
    label: "Lab",
    classification: "independent-project",
    shortDescription: "Unpublished placeholder. Verified lab detail has not been added.",
    prose: {
      observation: "Verified project detail has not been added.",
      whyItMatters: "This entry stays unpublished until the lab description is confirmed.",
      recommendation: "Replace this placeholder before publishing.",
    },
    highlights: [],
  }),
  project({
    status: "draft",
    slug: "enterprise-conversational-ai",
    title: "Enterprise conversational AI implementation",
    category: "Draft",
    needsConfirmation: true,
    shortDescription: "Unpublished placeholder. Classification and outcomes are not confirmed.",
    prose: {
      observation: "Verified project detail has not been added.",
      whyItMatters:
        "This entry stays unpublished until classification, attribution, and outcomes are confirmed.",
      recommendation: "Replace this placeholder before publishing.",
    },
    highlights: [],
  }),
  project({
    status: "draft",
    slug: "internal-business-application",
    title: "Internal business application development",
    category: "Draft",
    classification: "independent-project",
    shortDescription: "Unpublished placeholder. Verified project detail has not been added.",
    prose: {
      observation: "Verified project detail has not been added.",
      whyItMatters: "This entry stays unpublished until the description is confirmed.",
      recommendation: "Replace this placeholder before publishing.",
    },
    highlights: [],
  }),
  project({
    status: "draft",
    slug: "enterprise-contact-center-migration",
    title: "Enterprise contact center migration experience",
    category: "Draft",
    needsConfirmation: true,
    shortDescription:
      "Unpublished placeholder. Do not describe this as a Crimson Technology engagement until attribution is confirmed.",
    prose: {
      observation: "Verified project detail has not been added.",
      whyItMatters:
        "Prior professional work must not be published as a Crimson Technology engagement.",
      recommendation: "Confirm classification and attribution before publishing.",
    },
    highlights: [],
  }),
  project({
    status: "draft",
    slug: "ai-workflow-automation-prototype",
    title: "AI-powered workflow automation prototypes",
    category: "Prototype",
    label: "Prototype",
    classification: "independent-project",
    shortDescription: "Unpublished placeholder. Verified prototype detail has not been added.",
    prose: {
      observation: "Verified project detail has not been added.",
      whyItMatters: "This entry stays unpublished until the prototype description is confirmed.",
      recommendation: "Label it as a prototype when it is published. Do not present it as a production implementation.",
    },
    highlights: [],
  }),
];

function isPublished(project: Project): boolean {
  return project.status !== "draft";
}

export function getPublishedProjects(): Project[] {
  return projects.filter(isPublished);
}

export function getProject(slug: string): Project | undefined {
  const project = projects.find((item) => item.slug === slug);
  if (!project || !isPublished(project)) return undefined;
  return project;
}
