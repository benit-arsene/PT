interface LiveProjectButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

const baseClasses = [
  "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5",
  "text-sm font-medium transition-colors duration-300",
]
  .filter(Boolean)
  .join(" ");

/**
 * Ghost project action. With a real URL it opens the project in a new tab;
 * without one it degrades to a non-interactive "Coming Soon" state instead of
 * a dead link.
 */
export default function LiveProjectButton({
  href,
  label,
  className,
}: LiveProjectButtonProps) {
  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={[
          baseClasses,
          "border border-fog/20 text-fog hover:border-accent/60 hover:text-accent-light",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
          "focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {label ?? "Live Project"}
        <svg
          aria-hidden="true"
          className="h-4 w-4"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M7 17L17 7M17 7H8m9 0v9"
          />
        </svg>
      </a>
    );
  }

  return (
    <span
      aria-disabled="true"
      className={[
        baseClasses,
        "border border-fog/10 text-fog-secondary/70 select-none",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label ?? "Coming Soon"}
      <svg
        aria-hidden="true"
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    </span>
  );
}
