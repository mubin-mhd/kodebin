export function LoginIcon({ className = "h-4.5 w-4.5" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
    >
      <path
        d="M15 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-4"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M10 16 6 12l4-4M6 12h10"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
