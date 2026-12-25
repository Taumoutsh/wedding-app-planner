export const ProgressBar = ({ percentage, className = '' }: { percentage: number; className?: string }) => (
  <div className={`h-2 overflow-hidden rounded-full bg-track/60 ${className}`}>
    <div
      className="h-full rounded-full bg-wine transition-all duration-300"
      style={{ width: `${percentage}%` }}
    />
  </div>
);
