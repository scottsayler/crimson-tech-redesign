import { Credentials } from "@/components/sections/Credentials";
import { CTABand } from "@/components/sections/CTABand";
import { ContextualLinks } from "@/components/sections/ContextualLinks";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { ProfessionalExperience } from "@/components/sections/ProfessionalExperience";
import { AdvisorProse } from "@/components/sections/AdvisorProse";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { credentials } from "@/content/credentials";
import {
  aboutWhatWeAre,
  advisoryCompensation,
  consultingCompensation,
  engagementFundingFaq,
  founderProfile,
  independenceProof,
  originStory,
} from "@/content/credibility";
import { technologyDomains } from "@/content/enterprise-consulting";
import { solutions } from "@/content/solutions";
import { getFeaturedResearch } from "@/lib/relationships";
import {
  buildAboutPage,
  buildBreadcrumbList,
  buildFaqPage,
  buildSchemaGraph,
} from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const aboutDescription =
  "Crimson Technology is an independent consulting and advisory firm for technology decisions and enterprise delivery.";

export const metadata = createMetadata({
  title: "About",
  description: aboutDescription,
  path: "/about",
});

export default function AboutPage() {
  const featuredResearch = getFeaturedResearch(3);

  return (
    <>
      <JsonLd
        data={buildSchemaGraph([
          buildAboutPage({
            name: "About Crimson Technology",
            description: aboutDescription,
            path: "/about",
          }),
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "About", path: "/about" },
          ]),
          buildFaqPage(
            engagementFundingFaq.map((item) => ({
              question: item.question,
              answer: item.answer,
            })),
          ),
        ])}
      />

      <Section className="!pb-12">
        <SectionHeader
          as="h1"
          eyebrow="About"
          title="About Crimson Technology"
          description="An independent firm for technology decisions and enterprise technology delivery."
        />
        <AdvisorProse prose={aboutWhatWeAre} className="max-w-3xl" />
      </Section>

      <Section variant="muted">
        <SectionHeader
          title="Consulting philosophy"
          description="Document the requirement before recommending a vendor. Separate a recommendation from the work of delivering it."
        />
        <ul className="max-w-3xl space-y-3">
          {independenceProof.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <p className="text-sm leading-relaxed text-ink-muted">{advisoryCompensation}</p>
          <p className="text-sm leading-relaxed text-ink-muted">{consultingCompensation}</p>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <h2 className="text-2xl font-semibold text-ink">{founderProfile.name}</h2>
            <p className="mt-1 text-ink-muted">{founderProfile.title}</p>
            <AdvisorProse prose={founderProfile.prose} className="mt-6" />
            <AdvisorProse prose={originStory} className="mt-6" />
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-lg font-semibold text-ink">Experience</h3>
            <div className="mt-4">
              <ProfessionalExperience />
            </div>
          </div>
        </div>
      </Section>

      <Section variant="muted">
        <SectionHeader
          title="Technology expertise"
          description="The practices concentrate on these domains."
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {technologyDomains.map((domain) => (
            <li key={domain} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
              {domain}
            </li>
          ))}
        </ul>
      </Section>

      {credentials.length > 0 ? (
        <Section>
          <SectionHeader
            title="Certifications and credentials"
            description="Verified certifications are listed with the issuing organization."
          />
          <Credentials />
        </Section>
      ) : null}

      <Section variant={credentials.length > 0 ? "muted" : "default"}>
        <SectionHeader
          title="Engagement models"
          description="Independent advisory stands on its own. Embedded consulting, project-based consulting, and subcontracting are fee-based models inside Enterprise Consulting."
        />
        <EngagementModels />
      </Section>

      <Section variant="muted">
        <SectionHeader title="Compensation" />
        <dl className="mx-auto max-w-3xl space-y-8">
          {engagementFundingFaq.map((item) => (
            <div key={item.question}>
              <dt className="text-lg font-semibold text-ink">{item.question}</dt>
              <dd className="mt-2 leading-relaxed text-ink-muted">{item.answer}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <ContextualLinks research={featuredResearch} solutions={solutions.slice(0, 3)} />

      <CTABand
        title="Discuss advisory or consulting"
        description="Describe the decision, initiative, or partnership. We respond within one business day."
      />
    </>
  );
}
