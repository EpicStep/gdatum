// gdatum logo — kept in sync with `src/app/icon.svg`. The .svg file is what
// Next.js auto-links as `<link rel="icon">`; this component is what we
// render in the header so the mark uses the same shape, not a separate one.

interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}

export function Logo({ size = 28, className, title = 'gdatum' }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      fill="none"
      role="img"
      aria-label={title}
      className={className}
    >
      <defs>
        <linearGradient id="gdatum-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#26C9FF" />
          <stop offset="100%" stopColor="#1259D8" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="url(#gdatum-bg)" />
      <path
        d="M 12 24 L 22 24 L 26 14 L 32 32 L 38 18 L 46 18"
        stroke="#FFFFFF"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M 46 18 L 46 42 Q 46 50 38 50 L 28 50"
        stroke="#FFFFFF"
        strokeWidth={3.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx={26} cy={50} r={3} fill="#7FFEC8" />
    </svg>
  );
}
