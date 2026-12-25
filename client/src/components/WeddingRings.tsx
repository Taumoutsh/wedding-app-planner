interface WeddingRingsProps {
  percentage: number;
  progressLabel: string;
  budget: string;
  budgetLabel: string;
  className?: string;
}

const RING = { cy: 150, r: 110, fill: 'none', strokeWidth: 22 };

// The two interlocked wedding rings of the header: the left one fills up with
// the overall progress, the right one carries the total budget.
export const WeddingRings = ({
  percentage,
  progressLabel,
  budget,
  budgetLabel,
  className,
}: WeddingRingsProps) => {
  const track = <circle cx="170" {...RING} className="stroke-track" />;
  const progressArc = percentage > 0 && (
    <circle
      cx="170"
      {...RING}
      className="stroke-wine transition-all duration-500"
      strokeLinecap="round"
      pathLength={100}
      strokeDasharray={`${percentage} 100`}
      transform="rotate(-90 170 150)"
    />
  );

  return (
    <svg
      role="img"
      aria-label={`${percentage} % ${progressLabel}, ${budget} ${budgetLabel}`}
      viewBox="44 24 412 252"
      className={className}
    >
      <defs>
        {/* The upper crossing, where the progress ring passes back over the budget ring.
            The gap clip is slightly smaller so no seam shows on the ring itself. */}
        <clipPath id="rings-crossing">
          <rect x="216" y="36" width="68" height="76" />
        </clipPath>
        <clipPath id="rings-gap">
          <rect x="222" y="42" width="56" height="64" />
        </clipPath>
      </defs>
      {track}
      {progressArc}
      <circle cx="330" {...RING} strokeWidth={32} className="stroke-blush" />
      <circle cx="330" {...RING} className="stroke-rose" />
      <g clipPath="url(#rings-gap)">
        <circle cx="170" {...RING} strokeWidth={32} className="stroke-blush" />
      </g>
      <g clipPath="url(#rings-crossing)">
        {/* Past ~20% the arc covers the whole crossing; the pale track would only fringe it. */}
        {percentage < 22 && track}
        {progressArc}
      </g>
      <g textAnchor="middle" className="fill-ink font-display">
        <text x="140" y="156" fontSize="42" fontWeight="600">
          {percentage} %
        </text>
        <text x="140" y="180" fontSize="16">
          {progressLabel}
        </text>
        <text x="360" y="156" fontSize={budget.length > 10 ? 22 : budget.length > 8 ? 26 : 30} fontWeight="600">
          {budget}
        </text>
        <text x="360" y="180" fontSize="16">
          {budgetLabel}
        </text>
      </g>
    </svg>
  );
};
