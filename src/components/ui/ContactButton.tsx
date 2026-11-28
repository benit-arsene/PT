interface ContactButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

/**
 * Emerald outlined pill CTA. Renders a real anchor so it stays keyboard
 * accessible and respects normal navigation (including `#contact`).
 */
export default function ContactButton({
  label = "Get In Touch",
  href = "#contact",
  className,
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={[
        "inline-flex items-center justify-center gap-2 rounded-full",
        "border border-accent/50 px-6 py-3 text-sm font-medium text-fog sm:text-base",
        "transition-colors duration-300",
        "hover:border-accent hover:bg-accent/10 hover:text-accent-light",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        "focus-visible:ring-offset-2 focus-visible:ring-offset-ink",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {label}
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
          d="M17 8l4 4m0 0l-4 4m4-4H3"
        />
      </svg>
    </a>
  );
}
