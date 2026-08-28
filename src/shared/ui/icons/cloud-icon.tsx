export function CloudIcon({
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
        d="M7.5 18a4 4 0 0 1-.6-7.95A5 5 0 0 1 16.2 8.2 4.3 4.3 0 0 1 20 12.4a4 4 0 0 1-4 3.6H7.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}
