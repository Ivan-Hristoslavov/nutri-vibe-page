/** The brand pulse line used as a decorative background. */
export function PulseLine({
  className = "",
  stroke = "#D4FF3A",
  strokeWidth = 3,
}: {
  className?: string;
  stroke?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      aria-hidden
      className={className}
      viewBox="0 0 1400 200"
      preserveAspectRatio="none"
    >
      <polyline
        points="0,100 420,100 520,100 580,170 650,20 700,100 1400,100"
        fill="none"
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
