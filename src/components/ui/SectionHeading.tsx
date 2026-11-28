import type { ElementType, ReactNode } from "react";

type HeadingLevel = "h1" | "h2" | "h3";

interface SectionHeadingProps {
  children: ReactNode;
  as?: HeadingLevel;
  className?: string;
}

/**
 * Display heading shared by the portfolio sections.
 *
 * `.display-heading` already provides the Kanit display face, uppercase
 * treatment and the 180deg display gradient; this only adds sizing and
 * spacing so callers stay consistent.
 */
export default function SectionHeading({
  children,
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const TagName = Tag as ElementType;

  return (
    <TagName
      className={[
        "display-heading text-4xl sm:text-5xl lg:text-6xl",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </TagName>
  );
}
