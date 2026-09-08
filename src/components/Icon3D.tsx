type Shape = "sphere" | "prism" | "torus" | "cube" | "spark";

/**
 * Custom 3D-feel iconography built from gradients so it matches the floating
 * glass-shape material rather than a flat icon pack.
 */
export function Icon3D({
  shape = "sphere",
  size = 56,
  className = "",
}: {
  shape?: Shape;
  size?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 rounded-full blur-lg"
        style={{ background: "var(--gradient-brand)", opacity: 0.45 }}
      />
      <svg viewBox="0 0 64 64" width={size} height={size} className="relative">
        <defs>
          <linearGradient id={`g3d-${shape}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8E86FF" />
            <stop offset="55%" stopColor="#6C63E0" />
            <stop offset="100%" stopColor="#3E23B8" />
          </linearGradient>
          <radialGradient id={`gl-${shape}`} cx="32%" cy="26%" r="55%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </radialGradient>
        </defs>
        {shape === "sphere" && (
          <>
            <circle cx="32" cy="32" r="24" fill={`url(#g3d-${shape})`} />
            <circle cx="32" cy="32" r="24" fill={`url(#gl-${shape})`} />
          </>
        )}
        {shape === "prism" && (
          <>
            <path d="M32 6 58 52H6z" fill={`url(#g3d-${shape})`} />
            <path d="M32 6 58 52H6z" fill={`url(#gl-${shape})`} />
            <path d="M32 6v46" stroke="#fff" strokeOpacity="0.25" strokeWidth="1.5" />
          </>
        )}
        {shape === "torus" && (
          <>
            <circle
              cx="32"
              cy="32"
              r="21"
              fill="none"
              stroke={`url(#g3d-${shape})`}
              strokeWidth="13"
            />
            <circle cx="32" cy="32" r="27" fill={`url(#gl-${shape})`} />
          </>
        )}
        {shape === "cube" && (
          <>
            <path d="M32 6l22 12v28L32 58 10 46V18z" fill={`url(#g3d-${shape})`} />
            <path d="M32 6l22 12-22 12-22-12z" fill="#fff" fillOpacity="0.22" />
            <path d="M32 30v28" stroke="#fff" strokeOpacity="0.22" strokeWidth="1.5" />
          </>
        )}
        {shape === "spark" && (
          <>
            <path
              d="M32 4l6 20 20 8-20 8-6 20-6-20-20-8 20-8z"
              fill={`url(#g3d-${shape})`}
            />
            <path
              d="M32 4l6 20 20 8-20 8-6 20-6-20-20-8 20-8z"
              fill={`url(#gl-${shape})`}
            />
          </>
        )}
      </svg>
    </span>
  );
}
