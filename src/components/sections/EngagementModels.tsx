import { engagementModels } from "@/content/credibility";

export function EngagementModels() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {engagementModels.map((model) => (
        <article
          key={model.title}
          className="flex h-full flex-col rounded-lg border border-stone-200 bg-white p-6"
        >
          <p className="text-xs font-semibold uppercase tracking-wider text-crimson">
            {model.practice}
          </p>
          <h3 className="mt-2 text-lg font-semibold text-ink">{model.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted">
            {model.description}
          </p>
        </article>
      ))}
    </div>
  );
}
