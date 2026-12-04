import Link from "next/link";
import { Credentials } from "@/components/sections/Credentials";
import { CTABand } from "@/components/sections/CTABand";
import { ProfessionalExperience } from "@/components/sections/ProfessionalExperience";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { credentials } from "@/content/credentials";
import {
  advisoryCompensation,
  consultingCompensation,
} from "@/content/credibility";
import { contactHref } from "@/content/contact";
import {
  consultingCapabilities,
  consultingPartnerships,
  enterpriseConsultingHero,
} from "@/content/enterprise-consulting";
import { buildBreadcrumbList, buildSchemaGraph, buildService } from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

const pageDescription =
  "Fee-based enterprise consulting for solution architecture, business systems, AI, contact center transformation, and technology delivery. Hourly, project-based, and subcontracted engagements.";

export const metadata = createMetadata({
  title: "Enterprise Consulting",
  description: pageDescription,
  path: "/enterprise-consulting",
});

export default function EnterpriseConsultingPage() {
  return (
    <>
      <JsonLd
        data={buildSchemaGraph([
          buildService({
            name: "Enterprise Consulting",
            description: pageDescription,
            path: "/enterprise-consulting",
          }),
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Enterprise Consulting", path: "/enterprise-consulting" },
          ]),
        ])}
      />

      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f5f4_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <Container className="relative">
          <p className="text-sm font-semibold uppercase tracking-wider text-crimson">
            {enterpriseConsultingHero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-ink md:text-5xl lg:text-6xl">
            {enterpriseConsultingHero.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink-muted md:text-xl">
            {enterpriseConsultingHero.introduction}
          </p>
          <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            <Button href={contactHref("Enterprise Consulting")} className="w-full">
              Discuss a Consulting Engagement
            </Button>
            <Button href={contactHref("Consulting Partnerships")} className="w-full">
              Explore Consulting Partnerships
            </Button>
          </div>
          <p className="mt-6 text-sm text-ink-muted">
            <Link href="/about" className="font-medium text-crimson hover:text-crimson-dark">
              View experience and credentials
            </Link>
          </p>
        </Container>
      </section>

      <Section variant="muted">
        <SectionHeader
          title="Experience"
          description="Contact center, cloud communications, customer experience, and technology transformation."
        />
        <ProfessionalExperience />
      </Section>

      <Section>
        <SectionHeader
          title="Consulting capabilities"
          description="The work covers requirements, architecture, delivery, and operational readiness."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {consultingCapabilities.map((capability) => (
            <article
              key={capability.title}
              id={capability.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}
              className="rounded-lg border border-stone-200 bg-white p-6"
            >
              <h3 className="text-lg font-semibold text-ink">{capability.title}</h3>
              <ul className="mt-4 space-y-2">
                {capability.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Section>

      <Section variant="muted" id="partnerships">
        <SectionHeader
          title="Consulting partnerships"
          description="Crimson Technology supports direct client work and delivery partnerships. These are firm engagements, compensated as fee-based professional services."
        />
        <ul className="grid gap-3 sm:grid-cols-2">
          {consultingPartnerships.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-ink-muted">
          {consultingCompensation} Embedded consulting, project-based consulting, and
          subcontracting are engagement models inside this practice.
        </p>
        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-ink-muted">
          <Link
            href={contactHref("C2C and Subcontracting")}
            className="font-medium text-crimson hover:text-crimson-dark"
          >
            Discuss a C2C or subcontracting engagement
          </Link>
        </p>
      </Section>

      <Section>
        <SectionHeader
          title="How this differs from Technology Advisory"
          description={consultingCompensation}
        />
        <p className="max-w-3xl text-sm leading-relaxed text-ink-muted">
          {advisoryCompensation}{" "}
          <Link href="/solutions" className="font-medium text-crimson hover:text-crimson-dark">
            Explore Technology Advisory
          </Link>
        </p>
      </Section>

      {credentials.length > 0 ? (
        <Section variant="muted">
          <SectionHeader title="Certifications" />
          <Credentials />
        </Section>
      ) : null}

      <CTABand
        title="Discuss a consulting engagement"
        description="Describe the initiative or partnership. We respond within one business day."
        primaryLabel="Discuss a Consulting Engagement"
        primaryHref={contactHref("Enterprise Consulting")}
        secondaryLabel="Explore Consulting Partnerships"
        secondaryHref={contactHref("Consulting Partnerships")}
      />
    </>
  );
}
