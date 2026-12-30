
export default function DownloadProgressIcon({
  progress = 0,
  size = 17,
  className = "",
}) {
  const safeProgress = Math.min(
    99,
    Math.max(0, Number(progress) || 0)
  );

  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset =
    circumference - (safeProgress / 100) * circumference;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label={`Download ${Math.round(safeProgress)}%`}
    >
      <circle
        cx="50"
        cy="50"
        r={radius}
        stroke="currentColor"
        strokeOpacity="0.2"
        strokeWidth="8"
      />

      <circle
        cx="50"
        cy="50"
        r={radius}
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 50 50)"
      />

      <text
        x="50"
        y="54"
        textAnchor="middle"
        dominantBaseline="middle"
        fill="currentColor"
        fontSize="25"
        fontWeight="600"
      >
        {Math.round(safeProgress)}
      </text>
    </svg>
  );
}
