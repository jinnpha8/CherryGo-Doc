/** Cherry mark — same artwork as the favicon (scripts/brand-mark.svg). */
export function Logo({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="16" fill="#fde4ea" />
      <path d="M22 40 C24 27, 32 18, 44 13" stroke="#4f8a3c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M40 42 C40 31, 41 22, 44 13" stroke="#4f8a3c" strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M44 13 C49 9, 55 10, 57 15 C52 18, 47 17, 44 13Z" fill="#6fb05a" />
      <circle cx="21" cy="43" r="11" fill="#e4577a" />
      <circle cx="41" cy="45" r="11" fill="#c63f62" />
      <circle cx="17.5" cy="39" r="2.8" fill="#fff" opacity=".75" />
      <circle cx="37.5" cy="41" r="2.8" fill="#fff" opacity=".6" />
    </svg>
  );
}
