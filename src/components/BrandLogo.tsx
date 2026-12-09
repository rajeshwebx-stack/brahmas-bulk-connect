interface BrandLogoProps {
  variant?: "default" | "light";
  size?: "sm" | "md" | "lg";
  showSubtitle?: boolean;
  className?: string;
}

export function BrandLogo({
  variant = "default",
  size = "md",
  showSubtitle = true,
  className = "",
}: BrandLogoProps) {
  const isLight = variant === "light";

  const sizeClasses = {
    sm: "h-8 w-8 min-w-[2rem]",
    md: "h-9 w-9 min-w-[2.25rem]",
    lg: "h-11 w-11 min-w-[2.75rem]",
  }[size];

  const titleClasses = {
    sm: "text-sm",
    md: "text-base md:text-lg",
    lg: "text-lg md:text-xl",
  }[size];

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* "BG" Monogram Emblem */}
      <div className={`relative shrink-0 overflow-hidden rounded-lg shadow-sm ${sizeClasses}`}>
        {isLight ? (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-label="Brahmas Garments BG Logo"
          >
            <defs>
              <linearGradient id="bgBadgeLight" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#F1F5F9" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="9" fill="url(#bgBadgeLight)" />
            <rect x="1" y="1" width="38" height="38" rx="8" stroke="#2BA4B5" strokeWidth="1.5" strokeOpacity="0.5" />
            <g fontFamily="'Montserrat', 'Inter', system-ui, sans-serif" fontWeight="900" fontSize="19">
              <text x="5" y="27" fill="#163B70" letterSpacing="-0.5">B</text>
              <text x="19" y="27" fill="#2BA4B5" letterSpacing="-0.5">G</text>
            </g>
            <circle cx="34" cy="25" r="2" fill="#2BA4B5" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full"
            aria-label="Brahmas Garments BG Logo"
          >
            <defs>
              <linearGradient id="bgBadgeDark" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1E4B8F" />
                <stop offset="100%" stopColor="#0F2852" />
              </linearGradient>
              <linearGradient id="tealGrad" x1="18" y1="12" x2="34" y2="28" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#2BA4B5" />
              </linearGradient>
            </defs>
            <rect width="40" height="40" rx="9" fill="url(#bgBadgeDark)" />
            <rect x="1" y="1" width="38" height="38" rx="8" stroke="#38BDF8" strokeWidth="1.2" strokeOpacity="0.35" />
            <g fontFamily="'Montserrat', 'Inter', system-ui, sans-serif" fontWeight="900" fontSize="19">
              <text x="5" y="27" fill="#FFFFFF" letterSpacing="-0.5">B</text>
              <text x="19" y="27" fill="url(#tealGrad)" letterSpacing="-0.5">G</text>
            </g>
            <circle cx="34" cy="25" r="2" fill="#38BDF8" />
          </svg>
        )}
      </div>

      {/* Brand Text */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-display font-bold tracking-tight ${titleClasses} ${
            isLight ? "text-white" : "text-primary"
          }`}
        >
          Brahmas Garments
        </span>
        {showSubtitle && (
          <span
            className={`hidden text-[11px] font-semibold uppercase tracking-wider md:block ${
              isLight ? "text-white/70" : "text-muted-foreground"
            }`}
          >
            Institutional Uniforms · Erode
          </span>
        )}
      </div>
    </div>
  );
}
