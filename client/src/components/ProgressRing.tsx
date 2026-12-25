// Small gauge shown in front of a subtask; turns into a check mark at 100%.
export const ProgressRing = ({ percentage }: { percentage: number }) => (
  <svg viewBox="0 0 24 24" className="h-6 w-6 flex-shrink-0" aria-hidden="true">
    {percentage >= 100 ? (
      <>
        <circle cx="12" cy="12" r="11.5" className="fill-wine" />
        <path d="M7 12.5l3.5 3.5L17 9" fill="none" className="stroke-on-wine" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" />
      </>
    ) : (
      <>
        <circle cx="12" cy="12" r="9.5" fill="none" className="stroke-track" strokeWidth={4} />
        {percentage > 0 && (
          <circle
            cx="12"
            cy="12"
            r="9.5"
            fill="none"
            className="stroke-wine transition-all duration-300"
            strokeWidth={4}
            pathLength={100}
            strokeDasharray={`${percentage} 100`}
            transform="rotate(-90 12 12)"
          />
        )}
      </>
    )}
  </svg>
);
