import { BRIDGE_STEPS } from '../data/agencyData';

export function BridgeSection() {
  return (
    <section
      id="bridge"
      className="bg-surface-low border-y border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col gap-10">
        <div className="flex flex-col gap-2 max-w-2xl">
          <span className="font-mono text-xs font-medium tracking-wide text-secondary">
            The Creator-to-Brand Bridge
          </span>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12] tracking-[-0.02em] text-ink [text-wrap:balance]">
            How one studio desk serves both sides of the deal.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {BRIDGE_STEPS.map((step) => (
            <article
              key={step.number}
              className="h-full p-6 rounded-xl bg-surface-lowest border border-outline-variant flex flex-col justify-between gap-6"
            >
              <div className="flex flex-col gap-3">
                <span
                  className={`font-mono text-xs font-medium tracking-wide ${
                    step.accent === 'primary' ? 'text-primary' : 'text-secondary'
                  }`}
                >
                  {step.kicker}
                </span>
                <h3 className="font-display font-semibold text-xl leading-snug text-ink">
                  {step.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-muted [text-wrap:pretty]">
                  {step.description}
                </p>
              </div>

              <p className="pt-4 border-t border-outline-variant font-mono text-xs text-ink-muted">
                {step.outputLabel}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
