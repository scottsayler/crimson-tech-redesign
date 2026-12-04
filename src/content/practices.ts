export type Practice = {
  slug: string;
  title: string;
  shortDescription: string;
  href: string;
};

export const practices: Practice[] = [
  {
    slug: "technology-advisory",
    title: "Technology Advisory",
    shortDescription:
      "Independent recommendations for technology strategy, vendor evaluation, and selection.",
    href: "/solutions",
  },
  {
    slug: "enterprise-consulting",
    title: "Enterprise Consulting",
    shortDescription:
      "Fee-based consulting for architecture, implementation, and delivery.",
    href: "/enterprise-consulting",
  },
  {
    slug: "crimson-cx",
    title: "Crimson CX",
    shortDescription:
      "A specialized financial services practice for banks, credit unions, contact centers, and AI.",
    href: "/crimson-cx",
  },
];

export function getPractice(slug: string): Practice | undefined {
  return practices.find((p) => p.slug === slug);
}
