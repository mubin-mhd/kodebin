export function CommunityIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <circle
        cx="8"
        cy="9"
        r="2.2"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <circle
        cx="16"
        cy="9"
        r="2.2"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M4.5 17.5c.6-2 2.2-3 4-3s3.4 1 4 3M11.5 17.5c.6-2 2.2-3 4-3s3.4 1 4 3"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
