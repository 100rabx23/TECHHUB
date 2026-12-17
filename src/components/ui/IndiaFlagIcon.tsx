export function IndiaFlagIcon({ className = "h-3.5 w-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 30 20"
      className={`inline-block shrink-0 rounded-[2px] border border-black/15 ${className}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="India"
    >
      <rect width="30" height="6.67" y="0" fill="#FF9933" />
      <rect width="30" height="6.67" y="6.67" fill="#FFFFFF" />
      <rect width="30" height="6.67" y="13.33" fill="#138808" />
      <circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080" strokeWidth="0.6" />
      <circle cx="15" cy="10" r="0.45" fill="#000080" />
      <g stroke="#000080" strokeWidth="0.35">
        <line x1="15" y1="7.7" x2="15" y2="12.3" />
        <line x1="12.7" y1="10" x2="17.3" y2="10" />
        <line x1="13.37" y1="8.37" x2="16.63" y2="11.63" />
        <line x1="16.63" y1="8.37" x2="13.37" y2="11.63" />
      </g>
    </svg>
  );
}
