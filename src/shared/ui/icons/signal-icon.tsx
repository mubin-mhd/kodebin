export function SignalIcon({
  className = "h-4.5 w-4.5",
}: {
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M5.5 11.5a9 9 0 0 1 13 0M8.3 14.3a5 5 0 0 1 7.4 0"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="12" cy="17.5" r="1.3" fill="currentColor" />
    </svg>
  );
}
