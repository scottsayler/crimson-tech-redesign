import Link from "next/link";
import { ContextualLinks } from "@/components/sections/ContextualLinks";
import { CTABand } from "@/components/sections/CTABand";
import { CredibilityBar } from "@/components/sections/CredibilityBar";
import { EngagementStandards } from "@/components/sections/EngagementStandards";
import { ServiceCard } from "@/components/sections/ServiceCard";
import { AdvisorProse } from "@/components/sections/AdvisorProse";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { advisoryCompensation } from "@/content/credibility";
import { practices } from "@/content/practices";
import { solutions } from "@/content/solutions";
import { getFeaturedResearch } from "@/lib/relationships";
import {
  buildBreadcrumbList,
  buildCollectionPage,
  buildSchemaGraph,
} from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const servicesIntro = {
  observation:
    "Technology Advisory is the independent recommendation practice. Engagements start from a decision such as a CCaaS renewal, a UCaaS migration, an AI pilot, or a connectivity review.",
  whyItMatters:
    "A recommendation is only useful when requirements and scoring criteria exist before vendors shape the conversation.",
  recommendation:
    "Fee-based architecture and delivery work is a separate practice. Use Enterprise Consulting when the need is implementation, not an independent recommendation.",
};

const notSureProse = {
  observation:
    "Many teams start with a renewal deadline or platform shortlist before defining internal requirements.",
  whyItMatters:
    "A short conversation can clarify scope, stakeholders, and the right first deliverable.",
  recommendation:
    "Schedule a conversation and we will outline a practical starting point.",
};

export const metadata = createMetadata({
  title: "Technology Advisory",
  description:
    "Independent technology advisory for strategy, vendor evaluation, contact center modernization, cloud communications, and commercial guidance.",
  path: "/solutions",
});

export default function SolutionsPage() {
  const featuredResearch = getFeaturedResearch(3);

  return (
    <>
      <JsonLd
        data={buildSchemaGraph([
          buildCollectionPage({
            name: "Technology Advisory",
            description:
              "Independent technology advisory for strategy, vendor evaluation, contact center modernization, cloud communications, and commercial guidance.",
            path: "/solutions",
          }),
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Technology Advisory", path: "/solutions" },
          ]),
        ])}
      />
      <Section className="!pb-12">
        <SectionHeader
          as="h1"
          eyebrow="Technology Advisory"
          title="Independent recommendations for technology decisions."
          description="Strategy, vendor evaluation, selection, and commercial guidance before a contract is signed."
        />
        <AdvisorProse prose={servicesIntro} className="mt-6 max-w-3xl" />
      </Section>

      <CredibilityBar />

      <Section variant="muted" className="!py-12">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((solution) => (
            <ServiceCard key={solution.slug} service={solution} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader
          eyebrow="Practices"
          title="Related practices"
          description="Enterprise Consulting is fee-based delivery. Crimson CX is the specialized financial services practice."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {practices
            .filter((practice) => practice.href !== "/solutions")
            .map((practice) => (
            <Link
              key={practice.slug}
              href={practice.href}
              className="group flex flex-col rounded-lg border border-stone-200 bg-white p-6 transition-all hover:border-crimson/30 hover:shadow-md"
            >
              <h3 className="text-lg font-semibold text-ink group-hover:text-crimson">
                {practice.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-ink-muted leading-relaxed">
                {practice.shortDescription}
              </p>
              <span className="mt-4 text-sm font-medium text-crimson">
                Learn more →
              </span>
            </Link>
          ))}
        </div>
      </Section>

      <Section variant="muted">
        <SectionHeader
          title="What makes an evaluation work"
          description="Practices applied on advisory evaluations."
        />
        <EngagementStandards />
      </Section>

      <ContextualLinks research={featuredResearch} />

      <Section>
        <div className="rounded-lg border border-stone-200 bg-stone-50 p-8 md:p-12">
          <h2 className="text-2xl font-semibold text-ink">
            Not sure which category fits?
          </h2>
          <AdvisorProse prose={notSureProse} className="mt-4 max-w-2xl" />
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink-muted">
            {advisoryCompensation}
          </p>
          <Link
            href="/contact?interest=Technology%20Advisory"
            className="mt-6 inline-block text-sm font-medium text-crimson hover:text-crimson-dark"
          >
            Discuss an advisory engagement →
          </Link>
        </div>
      </Section>

      <CTABand />
    </>
  );
}
