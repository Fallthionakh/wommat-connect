export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="url(#wommat-g)" />
        <path
          d="M8 11.5L11.6 21.5h2.1L16 14.7l2.3 6.8h2.1L24 11.5h-2.4l-2.2 7.2-2.4-7.2h-1.9l-2.4 7.2-2.2-7.2H8z"
          fill="white"
        />
        <defs>
          <linearGradient id="wommat-g" x1="0" y1="0" x2="32" y2="32">
            <stop stopColor="oklch(0.55 0.21 257)" />
            <stop offset="1" stopColor="oklch(0.42 0.20 265)" />
          </linearGradient>
        </defs>
      </svg>
      <span className="font-display text-lg font-bold tracking-tight text-foreground">
        WOMMAT
      </span>
    </div>
  );
}
