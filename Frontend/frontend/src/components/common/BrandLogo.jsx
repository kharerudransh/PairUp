const BrandLogo = ({ className = "h-8 w-8" }) => {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-surface-raised ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-4 w-4"
      >
        <path
          d="M9 6.5L3.5 12L9 17.5"
          stroke="var(--color-accent)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15 6.5L20.5 12L15 17.5"
          stroke="var(--color-text)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="12" r="1.75" fill="var(--color-success)" />
      </svg>
    </span>
  );
};

export default BrandLogo;
