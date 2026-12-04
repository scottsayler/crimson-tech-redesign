import { credentials, type Credential } from "@/content/credentials";

export function Credentials({
  items = credentials,
}: {
  items?: readonly Credential[];
}) {
  if (items.length === 0) return null;

  return (
    <ul className="grid gap-6 sm:grid-cols-2">
      {items.map((item) => (
        <li
          key={`${item.issuer}-${item.name}`}
          className="rounded-lg border border-stone-200 bg-white p-6"
        >
          {item.badgeImage ? (
            // Badge artwork is supplied with the credential record.
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.badgeImage}
              alt=""
              className="mb-4 h-12 w-auto"
            />
          ) : null}
          <h3 className="text-lg font-semibold text-ink">{item.name}</h3>
          <p className="mt-1 text-sm text-ink-muted">{item.issuer}</p>
          <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-crimson">
            {item.category}
          </p>
          <p className="mt-3 text-sm text-ink-muted">Issued {item.issueDate}</p>
          {item.expirationDate ? (
            <p className="text-sm text-ink-muted">Expires {item.expirationDate}</p>
          ) : null}
          {item.verificationUrl ? (
            <a
              href={item.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm font-medium text-crimson hover:text-crimson-dark"
            >
              Verify credential
            </a>
          ) : null}
        </li>
      ))}
    </ul>
  );
}
