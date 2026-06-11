export function TransitLogo({ className = "h-10 w-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden
    >
      <rect x="4" y="14" width="40" height="22" rx="4" fill="#D4A017" />
      <rect x="8" y="18" width="14" height="10" rx="2" fill="#7B1113" />
      <rect x="26" y="18" width="14" height="10" rx="2" fill="#7B1113" />
      <circle cx="14" cy="38" r="4" fill="#1a1a1a" />
      <circle cx="34" cy="38" r="4" fill="#1a1a1a" />
      <path
        d="M24 6 L28 14 H20 L24 6Z"
        fill="#7B1113"
      />
      <rect x="20" y="10" width="8" height="4" rx="1" fill="#F5C842" />
    </svg>
  );
}
