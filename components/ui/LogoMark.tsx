import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  /** Use "color" for on-light/dark backgrounds, "white" for solid white version */
  variant?: "color" | "white";
}

/**
 * SVG recreation of the Invest-Trust shield logo mark.
 * Shield with blue-to-indigo gradient and white diagonal wave stripes.
 */
export function LogoMark({ className, variant = "color" }: LogoMarkProps) {
  const gradId = "itam-shield-grad";
  const clipId = "itam-shield-clip";

  return (
    <svg
      viewBox="0 0 100 116"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("shrink-0", className)}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        {/* Diagonal gradient from light-blue (top-left) → deep indigo (bottom-right) */}
        <linearGradient id={gradId} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%"   stopColor={variant === "white" ? "#ffffff" : "#42A5F5"} stopOpacity="1" />
          <stop offset="45%"  stopColor={variant === "white" ? "#cccccc" : "#1976D2"} stopOpacity="1" />
          <stop offset="100%" stopColor={variant === "white" ? "#888888" : "#1A237E"} stopOpacity="1" />
        </linearGradient>

        {/* Shield clip path – classic heraldic rounded-bottom pentagon */}
        <clipPath id={clipId}>
          <path d="M50 3 L97 22 L97 64 C97 90 76 107 50 114 C24 107 3 90 3 64 L3 22 Z" />
        </clipPath>
      </defs>

      {/* Shield body */}
      <path
        d="M50 3 L97 22 L97 64 C97 90 76 107 50 114 C24 107 3 90 3 64 L3 22 Z"
        fill={`url(#${gradId})`}
      />

      {/*
        White diagonal stripes — they radiate from the lower-left region
        of the shield and sweep toward the upper-right, like the logo mark.
        Each is a thin path clipped inside the shield.
      */}
      <g clipPath={`url(#${clipId})`} fill="white" fillOpacity="0.85">
        {/* Stripe 1 – top-most */}
        <path d="M -8 72 L 34 6  L 44 6  L 2  72 Z" />
        {/* Stripe 2 */}
        <path d="M  2 80 L 48 6  L 58 6  L 12 80 Z" />
        {/* Stripe 3 */}
        <path d="M 14 88 L 62 6  L 72 6  L 24 88 Z" />
        {/* Stripe 4 */}
        <path d="M 28 96 L 76 8  L 86 11 L 38 96 Z" />
        {/* Stripe 5 */}
        <path d="M 42 104 L 90 16 L 97 20 L 55 106 Z" />
        {/* Stripe 6 – lower, partially clipped */}
        <path d="M 58 112 L 97 34 L 97 46 L 72 114 Z" />
        {/* Stripe 7 – bottom */}
        <path d="M 76 114 L 97 56 L 97 68 L 88 114 Z" />
      </g>
    </svg>
  );
}
