import headshot from "@/assets/headshot-placeholder.jpg";

/** Swap-ready slot for a Google Drive embed (or any iframe embed). */
export function EmbedSlot({
  label,
  embedUrl,
  aspect = "16 / 9",
}: {
  label: string;
  embedUrl?: string | null;
  aspect?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-surface-2" style={{ aspectRatio: aspect }}>
      {embedUrl ? (
        <iframe
          src={embedUrl}
          title={label}
          allow="autoplay; fullscreen"
          allowFullScreen
          loading="lazy"
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <div className="grid-lines absolute inset-0 flex flex-col items-center justify-center gap-2 p-4 text-center">
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-gradient shadow-[var(--glow-brand)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden className="text-primary-foreground">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <p className="text-xs font-medium leading-snug text-muted-foreground">{label}</p>
          <p className="text-[0.65rem] uppercase tracking-[0.18em] text-muted-foreground/70">
            Drive embed slot
          </p>
        </div>
      )}
    </div>
  );
}

/** Swap-ready slot for an image asset (testimonial screenshot, client logo). */
export function ImageSlot({
  label,
  src,
  aspect = "4 / 5",
}: {
  label: string;
  src?: string | null;
  aspect?: string;
}) {
  return (
    <div className="relative w-full overflow-hidden rounded-xl bg-surface-2" style={{ aspectRatio: aspect }}>
      {src ? (
        <img src={src} alt={label} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div className="grid-lines absolute inset-0 flex items-center justify-center p-4 text-center">
          <p className="text-xs font-medium leading-snug text-muted-foreground">{label}</p>
        </div>
      )}
    </div>
  );
}

/**
 * Duotone-treated headshot. The purple treatment fades away on hover,
 * revealing the photo in its original colour.
 */
export function Headshot({
  name,
  src,
  className = "",
}: {
  name: string;
  src?: string | null;
  className?: string;
}) {
  return (
    <div className={`headshot relative overflow-hidden rounded-xl bg-surface-2 ${className}`}>
      <img
        src={src ?? headshot}
        alt={`${name} — portrait`}
        loading="lazy"
        className="headshot-img h-full w-full object-cover"
      />
      <span
        aria-hidden
        className="headshot-tint absolute inset-0"
        style={{ background: "var(--gradient-brand)" }}
      />
      <span
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, color-mix(in oklab, var(--background) 70%, transparent), transparent 62%)",
        }}
      />
    </div>
  );
}
