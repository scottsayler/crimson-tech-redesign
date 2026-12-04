export const contactInterests = [
  "Technology Advisory",
  "Enterprise Consulting",
  "C2C and Subcontracting",
  "Consulting Partnerships",
  "Project-Based Engagement",
  "Crimson CX",
  "General Inquiry",
] as const;

export type ContactInterest = (typeof contactInterests)[number];

export function isContactInterest(value: string): value is ContactInterest {
  return (contactInterests as readonly string[]).includes(value);
}

export function contactHref(interest: ContactInterest): string {
  return `/contact?interest=${encodeURIComponent(interest)}`;
}
