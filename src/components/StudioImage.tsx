import { useState } from 'react';
import { Clapperboard } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function StudioImage({ src, alt, className = '', fallbackLabel }: StudioImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-surface-container text-ink-muted ${className}`}
      >
        <Clapperboard className="w-8 h-8 text-primary/70" aria-hidden="true" />
        <span className="font-mono text-xs tracking-wide text-ink-muted px-4 text-center">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
