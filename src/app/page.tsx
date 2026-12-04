import Link from "next/link";
import { CTABand } from "@/components/sections/CTABand";
import { EngagementModels } from "@/components/sections/EngagementModels";
import { ProfessionalExperience } from "@/components/sections/ProfessionalExperience";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  advisoryCompensation,
  consultingCompensation,
} from "@/content/credibility";
import {
  homepageExperience,
  homepageFinalCta,
  homepageHero,
  homepagePractices,
} from "@/content/home";

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white py-20 md:py-28">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#f5f5f4_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f4_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
        <Container className="relative">
          <p className="text-sm font-semibold uppercase tracking-wider text-crimson">
            {homepageHero.eyebrow}
          </p>
          <h1 className="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-ink md:text-5xl lg:text-6xl">
            {homepageHero.title}
          </h1>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-ink-muted md:text-xl">
            {homepageHero.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-2">
            <Button href="/solutions" className="w-full">
              Explore Advisory Services
            </Button>
            <Button href="/enterprise-consulting" className="w-full">
              Explore Enterprise Consulting
            </Button>
          </div>
        </Container>
      </section>

      <Section>
        <SectionHeader
          title="Two practices"
          description="Advisory and consulting are separate practices with equal weight."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {homepagePractices.map((practice) => (
            <article
              key={practice.href}
              className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-6"
            >
              <h2 className="text-2xl font-semibold text-ink">{practice.title}</h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {practice.description}
              </p>
              <ul className="mt-5 flex-1 space-y-2">
                {practice.capabilities.map((capability) => (
                  <li
                    key={capability}
                    className="flex gap-3 text-sm leading-relaxed text-ink-muted"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                    {capability}
                  </li>
                ))}
              </ul>
              <Link
                href={practice.href}
                className="mt-6 text-sm font-medium text-crimson hover:text-crimson-dark"
              >
                {practice.linkLabel} →
              </Link>
            </article>
          ))}
        </div>
      </Section>

      <Section variant="muted">
        <SectionHeader
          title={homepageExperience.title}
          description={homepageExperience.description}
        />
        <ProfessionalExperience />
      </Section>

      <Section>
        <SectionHeader
          title="How organizations engage Crimson Technology"
          description="Embedded consulting, project-based consulting, and subcontracting are fee-based models inside Enterprise Consulting."
        />
        <div className="mb-8 grid gap-4 md:grid-cols-2">
          <p className="text-sm leading-relaxed text-ink-muted">{advisoryCompensation}</p>
          <p className="text-sm leading-relaxed text-ink-muted">{consultingCompensation}</p>
        </div>
        <EngagementModels />
      </Section>

      <Section variant="muted">
        <SectionHeader
          title="Research, assessments, and Crimson CX"
          description="Decision guides, assessment tools, and the financial services practice stay available alongside both practices."
        />
        <div className="grid gap-6 md:grid-cols-3">
          <Link
            href="/research"
            className="rounded-lg border border-stone-200 bg-white p-6 text-sm font-medium text-ink hover:border-crimson/30 hover:text-crimson"
          >
            Research →
          </Link>
          <Link
            href="/decision-center"
            className="rounded-lg border border-stone-200 bg-white p-6 text-sm font-medium text-ink hover:border-crimson/30 hover:text-crimson"
          >
            Decision Center →
          </Link>
          <Link
            href="/crimson-cx"
            className="rounded-lg border border-stone-200 bg-white p-6 text-sm font-medium text-ink hover:border-crimson/30 hover:text-crimson"
          >
            Crimson CX →
          </Link>
        </div>
      </Section>

      <CTABand
        title={homepageFinalCta.title}
        description={homepageFinalCta.description}
        primaryLabel={homepageFinalCta.primaryLabel}
        primaryHref={homepageFinalCta.primaryHref}
        analyticsEvent="contact_cta_click"
        analyticsCtaLocation="homepage_final"
      />
    </>
  );
}
