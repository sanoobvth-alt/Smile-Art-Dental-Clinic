import { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function SafeImage({ src, alt, className = '', fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-soft-mint via-surface-container to-surface-highest text-deep-teal ${className}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-bright/80 border border-outline-variant">
          <Sparkles className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="px-4 text-center text-xs font-medium text-on-surface-variant">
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
