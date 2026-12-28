import { useState } from 'react';
import { Check } from 'lucide-react';

const STUDIO_EMAIL = 'hello@frameanddeal.studio';

export function AgencyFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer className="border-t border-outline-variant bg-surface-low">
      <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1">
          <span className="font-display font-semibold text-base text-ink">
            Frame &amp; Deal
          </span>
          <span className="text-ink-muted" aria-hidden="true">
            ·
          </span>
          <span className="text-[13px] text-ink-muted">
            Creator Production &amp; Brand Sponsorships
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted hover:text-ink transition-colors duration-150 cursor-pointer"
          >
            {copied && <Check className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />}
            <span>{copied ? 'Email copied' : STUDIO_EMAIL}</span>
          </button>
          <span className="font-mono text-xs text-ink-muted">© 2026 Frame &amp; Deal</span>
        </div>
      </div>
    </footer>
  );
}
