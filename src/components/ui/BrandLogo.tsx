export function BrandLogo({
  variant = "light",
  className = "",
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  const serabColor = variant === "dark" ? "#FFFFFF" : "#152232";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* SerabTech Green Ribbon S with White Circuit Trace & Nodes */}
      <svg
        viewBox="0 0 64 64"
        className="h-7 w-7 shrink-0"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="serabRibbonGrad" x1="12" y1="8" x2="52" y2="56" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#84E600" />
            <stop offset="50%" stopColor="#65C700" />
            <stop offset="100%" stopColor="#76B900" />
          </linearGradient>
        </defs>
        {/* Top S Arm */}
        <path
          d="M22 10H52L43 21H25L18 28L30 38L23 45L10 33C6 29 6 23 11 18L19 11C20.5 10.3 21.2 10 22 10Z"
          fill="url(#serabRibbonGrad)"
        />
        {/* Bottom S Arm */}
        <path
          d="M42 54H12L21 43H39L46 36L34 26L41 19L54 31C58 35 58 41 53 46L45 53C43.5 53.7 42.8 54 42 54Z"
          fill="url(#serabRibbonGrad)"
        />
        {/* Upper Circuit Trace & Terminal Node */}
        <path
          d="M39 15.5H25L18 22.5L26 30"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="40.5" cy="15.5" r="2.7" fill="#FFFFFF" />
        {/* Lower Circuit Trace & Terminal Node */}
        <path
          d="M25 48.5H39L46 41.5L38 34"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="23.5" cy="48.5" r="2.7" fill="#FFFFFF" />
      </svg>

      {/* Wordmark: SERAB (navy/white) + TECH (lime green) */}
      <span className="text-[15px] font-extrabold tracking-[0.06em] leading-none">
        <span style={{ color: serabColor }}>SERAB</span>
        <span className="text-[#6FD100]">TECH</span>
      </span>
    </span>
  );
}
