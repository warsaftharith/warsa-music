
export default function DownloadIcon({
  size = 17,
  className = "",
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="48"
        fill="currentColor"
      />

      <path
        d="M50 24V58M34 44L50 60L66 44"
        stroke="#090909"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <path
        d="M28 60V68A8 8 0 0 0 36 76H64A8 8 0 0 0 72 68V60"
        stroke="#090909"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
