export default function BrandMark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="var(--aqua)" strokeWidth="1.5" />
      <circle cx="9" cy="16" r="3" fill="var(--aqua)" />
      <circle cx="23" cy="9" r="3" fill="var(--warm)" />
      <circle cx="23" cy="23" r="3" fill="var(--aqua)" />
      <path d="M11.5 14.5 20.5 10M11.5 17.5 20.5 22" stroke="var(--text-dim)" strokeWidth="1.4" />
    </svg>
  );
}
