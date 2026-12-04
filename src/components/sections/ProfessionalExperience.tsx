import { professionalExperience } from "@/content/credibility";

export function ProfessionalExperience() {
  return (
    <ul className="space-y-3">
      {professionalExperience.map((item) => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-ink-muted">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-crimson" />
          {item}
        </li>
      ))}
    </ul>
  );
}
