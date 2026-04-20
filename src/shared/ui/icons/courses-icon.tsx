export function CoursesIcon({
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
        d="M4 5h12a2 2 0 0 1 2 2v12H6a2 2 0 0 1-2-2V5Z"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path d="M18 7h2v12h-2" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M8 9h6M8 12h6M8 15h4"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
    </svg>
  );
}
