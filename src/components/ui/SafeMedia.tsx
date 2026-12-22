import { useEffect, useState, type ImgHTMLAttributes } from "react";

interface SafeMediaProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  containerClassName?: string;
}

/**
 * Resilient media wrapper enforcing referrerPolicy, async decoding, explicit
 * fallback styling, and zero broken image frames if an asset ever fails to load.
 */
export function SafeMedia({
  src,
  alt,
  fallbackLabel,
  containerClassName = "",
  className = "",
  decoding = "async",
  ...rest
}: SafeMediaProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-start justify-end p-6 border border-[var(--rule)] bg-[var(--surface)] text-[var(--ink)] ${containerClassName}`}
      >
        <span className="font-index text-[var(--type-micro)] text-[var(--ink-muted)] mb-2">
          Image unavailable
        </span>
        <span className="font-display-editorial text-lg leading-tight">
          {fallbackLabel ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        decoding={decoding}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
        {...rest}
      />
    </div>
  );
}
