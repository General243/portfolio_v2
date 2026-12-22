/** Monogramme « B » tracé comme une topologie : un tronc, deux boucles, trois nœuds. */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <rect width="32" height="32" rx="7" fill="hsl(var(--primary))" />
    <path
      d="M10.5 7.5h6.25a4.25 4.25 0 0 1 0 8.5H10.5m0 0h7.25a4.25 4.25 0 0 1 0 8.5H10.5m0-17v17"
      fill="none"
      stroke="hsl(var(--primary-foreground))"
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <g fill="hsl(var(--primary-foreground))">
      <circle cx="10.5" cy="7.5" r="3" />
      <circle cx="10.5" cy="16" r="3" />
      <circle cx="10.5" cy="24.5" r="3" />
    </g>
  </svg>
);
