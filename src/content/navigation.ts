export type NavItem = {
  label: string;
  href: string;
  children?: "advisory" | "research";
};

export const primaryNav: NavItem[] = [
  { label: "Technology Advisory", href: "/solutions", children: "advisory" },
  { label: "Enterprise Consulting", href: "/enterprise-consulting" },
  { label: "Projects & Portfolio", href: "/projects" },
  { label: "Research", href: "/research", children: "research" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const ctaNav = {
  label: "Schedule a Conversation",
  href: "/contact",
} as const;
