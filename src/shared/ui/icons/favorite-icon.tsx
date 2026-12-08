export function FavoritesIcon({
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
        d="m12 3.5 2.63 5.33 5.88.85-4.25 4.15 1 5.86L12 16.92l-5.26 2.77 1-5.86-4.25-4.15 5.88-.85L12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}
