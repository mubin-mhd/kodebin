export function AccessibilityIcon({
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
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.9" />
      <circle cx="12" cy="7.7" r="1.3" fill="currentColor" />
      <path
        d="M7.8 10.5c2.8-.9 5.6-.9 8.4 0M12 11v4.5m0 0-2.2 3.5M12 15.5l2.2 3.5"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
