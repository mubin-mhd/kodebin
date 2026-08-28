export function BookIcon({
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
        d="M12 6.5v14"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M12 6.5C10 5 7.5 4.3 5 4.3A2 2 0 0 0 3 6.3v12c2.5 0 5 .7 7 2.2 2-1.5 4.5-2.2 7-2.2v-12a2 2 0 0 0-2-2c-2.5 0-5 .7-7 2.2Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}
