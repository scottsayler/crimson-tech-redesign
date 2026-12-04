import { CTABand } from "@/components/sections/CTABand";
import { ContextualLinks } from "@/components/sections/ContextualLinks";
import { ProjectCard } from "@/components/sections/ProjectCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { Section } from "@/components/ui/Section";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { getPublishedProjects } from "@/content/projects";
import { getFeaturedResearch } from "@/lib/relationships";
import {
  buildBreadcrumbList,
  buildCollectionPage,
  buildSchemaGraph,
} from "@/lib/schema";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  title: "Projects & Portfolio",
  description:
    "Published project profiles and CFBVerdict, an independent analytics product.",
  path: "/projects",
});

export default function ProjectsPage() {
  const featuredResearch = getFeaturedResearch(3);
  const publishedProjects = getPublishedProjects();

  return (
    <>
      <JsonLd
        data={buildSchemaGraph([
          buildCollectionPage({
            name: "Projects & Portfolio",
            description:
              "Published project profiles and CFBVerdict, an independent analytics product.",
            path: "/projects",
          }),
          buildBreadcrumbList([
            { name: "Home", path: "/" },
            { name: "Projects", path: "/projects" },
          ]),
        ])}
      />
      <Section className="!pb-12">
        <SectionHeader
          as="h1"
          eyebrow="Projects & Portfolio"
          title="Published work"
          description="Published project profiles, including CFBVerdict, an independent product."
        />
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-6 md:grid-cols-2">
          {publishedProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <ContextualLinks research={featuredResearch} />

      <CTABand />
    </>
  );
}
