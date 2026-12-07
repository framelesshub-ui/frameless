import { OUR_CLIENTS } from '@/data/clients';

/** Always-visible client logo strip shown right under the hero. */
export default function ClientStrip() {
  return (
    <section aria-label="Clients" className="relative z-10 border-y border-[var(--color-border)] bg-[var(--color-bg)]">
      <div className="editorial-container py-7 sm:py-8 flex flex-col lg:flex-row lg:items-center gap-5 lg:gap-10">
        <p className="text-[11px] font-mono tracking-[0.22em] uppercase text-[var(--color-muted)] flex-shrink-0">
          Trusted by brands like
        </p>
        <ul className="flex flex-wrap items-center gap-3 sm:gap-4">
          {OUR_CLIENTS.map((c) => (
            <li key={c.id} className="fx-client-chip">
              {c.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={c.logo} alt="" width={40} height={40} loading="lazy" className="fx-client-logo" />
              ) : (
                <span className="fx-client-logo fx-client-initials" aria-hidden="true">
                  {c.name.slice(0, 2).toUpperCase()}
                </span>
              )}
              <span className="text-sm font-medium">{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
