import { notFound } from "next/navigation";
import { ContextualLinks } from "@/components/sections/ContextualLinks";
import { CTABand } from "@/components/sections/CTABand";
import { AdvisorProse } from "@/components/sections/AdvisorProse";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { getProject, getPublishedProjects, type Project } from "@/content/projects";
import { getResearchForProject } from "@/lib/relationships";
import {
  buildBreadcrumbList,
  buildCreativeWork,
  buildSchemaGraph,
} from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

const classificationLabels: Record<NonNullable<Project["classification"]>, string> = {
  "crimson-engagement": "Crimson Technology engagement",
  "prior-experience": "Prior experience",
  "independent-project": "Independent technical project",
};

export async function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};

  return createMetadata({
    title: project.title,
    description: project.shortDescription,
    path: `/projects/${slug}`,
  });
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const relatedResearch = getResearchForProject(slug);
  const path = `/projects/${project.slug}`;

  return (
    <>
      <JsonLd
        data={buildSchemaGraph([
          buildCreativeWork({
            name: project.title,
            description: project.shortDescription,
            path,
          }),
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
            { name: project.title, path },
          ]),
        ])}
      />
      <Section className="!pb-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-crimson">
          {project.label ? `${project.label} · ${project.category}` : project.category}
        </p>
        {project.classification ? (
          <p className="mt-3 text-sm text-ink-muted">
            {classificationLabels[project.classification]}
          </p>
        ) : null}
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink md:text-5xl">
          {project.title}
        </h1>
        <AdvisorProse prose={project.prose} className="mt-6 max-w-3xl text-lg" />
        {project.externalUrl && (
          <div className="mt-8">
            <Button href={project.externalUrl} external>
              Visit {project.title}
            </Button>
          </div>
        )}
        {slug === "contact-center-transformation" && (
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/crimson-cx">Explore Crimson CX</Button>
            <Button href="/decision-center/banking-cx-friction-assessment" variant="outline">
              Take CX Friction Assessment
            </Button>
          </div>
        )}
        {slug === "ai-workflow-modernization" && (
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/crimson-cx">Explore Crimson CX</Button>
            <Button href="/industries/financial-services" variant="outline">
              Financial Services profile
            </Button>
          </div>
        )}
      </Section>

      <Section variant="muted" className="!py-12">
        {project.role ? (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-ink">Role and responsibilities</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">{project.role}</p>
          </div>
        ) : null}
        {project.architecture ? (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-ink">Technical architecture</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-muted">
              {project.architecture}
            </p>
          </div>
        ) : null}
        {project.highlights.length > 0 ? (
          <>
            <h2 className="text-2xl font-semibold text-ink">What we delivered</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex gap-3 rounded-lg border border-stone-200 bg-white p-5 text-ink-muted"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                  {highlight}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {project.deliverables && project.deliverables.length > 0 ? (
          <>
            <h3 className="mt-10 text-lg font-semibold text-ink">Deliverables</h3>
            <ul className="mt-4 space-y-3">
              {project.deliverables.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {project.technologies && project.technologies.length > 0 ? (
          <>
            <h3 className="mt-10 text-lg font-semibold text-ink">Technologies</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.technologies.map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-stone-200 bg-white px-3 py-1 text-sm text-ink-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {project.capabilities && project.capabilities.length > 0 ? (
          <>
            <h3 className="mt-10 text-lg font-semibold text-ink">Related consulting capabilities</h3>
            <ul className="mt-4 space-y-3">
              {project.capabilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-ink-muted">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                  {item}
                </li>
              ))}
            </ul>
          </>
        ) : null}
        {project.outcomes && project.outcomes.length > 0 ? (
          <>
            <h3 className="mt-10 text-lg font-semibold text-ink">Outcomes</h3>
            <ul className="mt-4 space-y-3">
              {project.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex gap-3 rounded-lg border border-crimson/20 bg-crimson-50 p-4 text-sm text-ink-muted"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
                  {outcome}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </Section>

      {slug === "cfbverdict" && (
        <Section>
          <h2 className="text-2xl font-semibold text-ink">Why we built it</h2>
          <AdvisorProse
            prose={{
              observation:
                "Clients asked for evidence that advisory recommendations could be translated into working software.",
              whyItMatters:
                "A live platform demonstrates architecture discipline and production execution more clearly than deliverables alone.",
              recommendation:
                "Use CFBVerdict as a reference for how we approach requirements, integrations, and production operations.",
            }}
            className="mt-4 max-w-3xl"
          />
        </Section>
      )}

      <ContextualLinks research={relatedResearch} />

      <CTABand
        title="Need something evaluated or built?"
        description="Share what you are evaluating. We will tell you whether we can help."
      />
    </>
  );
}
