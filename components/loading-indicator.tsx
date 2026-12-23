export default function LoadingIndicator({ isExiting = false }: { isExiting?: boolean }) {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#080b12]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_48%,rgba(203,213,225,0.035),transparent_45%)]"
      />
      <div
        aria-hidden="true"
        className={`relative transform-gpu transition-all duration-500 loading-exit-easing motion-reduce:transition-none ${
          isExiting ? "scale-75 opacity-0 blur-sm" : "scale-100 opacity-100 blur-0"
        }`}
      >
        <svg viewBox="0 0 100 56" className="h-12 w-28 overflow-visible">
          <defs>
            <linearGradient id="loading-infinity-gradient" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <path
            d="M50 28C40 14 27 7 16 11 1 16 1 40 16 45 27 49 40 42 50 28c10-14 23-21 34-17 15 5 15 29 0 34-11 4-24-3-34-17Z"
            fill="none"
            stroke="rgba(148,163,184,0.16)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M50 28C40 14 27 7 16 11 1 16 1 40 16 45 27 49 40 42 50 28c10-14 23-21 34-17 15 5 15 29 0 34-11 4-24-3-34-17Z"
            pathLength="100"
            fill="none"
            stroke="url(#loading-infinity-gradient)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray="34 66"
            className="loading-infinity-trace"
          />
        </svg>
      </div>
    </div>
  )
}
