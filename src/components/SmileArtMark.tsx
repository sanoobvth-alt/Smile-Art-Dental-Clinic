export function SmileArtMark({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      aria-hidden="true"
    >
      <path
        d="M7 9c0-2.5 2-4.5 5-4.5s5 2 5 4.5c0 2.2-.8 4.2-1.3 6.8-.3 1.5-1 2.7-1.9 2.7-.8 0-1.2-1.2-1.8-1.2s-1 1.2-1.8 1.2c-.9 0-1.6-1.2-1.9-2.7C7.8 13.2 7 11.2 7 9z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9.5 9.5c.7.7 1.6 1 2.5 1s1.8-.3 2.5-1" strokeLinecap="round" />
    </svg>
  );
}
