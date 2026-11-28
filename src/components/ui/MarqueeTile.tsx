import Image from "next/image";
import type { ReactNode } from "react";
import type { Project, ProjectIcon } from "@/data/portfolio";

/**
 * Local mirror of the icon treatments used by `Projects.tsx`. `Projects.tsx`
 * is out of scope for this task, so the map lives here until the legacy
 * project section is redesigned.
 */
const projectIcons: Record<ProjectIcon, ReactNode> = {
  listrack: (
    <Image
      src="/listrack-logo.png"
      alt=""
      width={24}
      height={24}
      className="h-6 w-6 object-contain"
    />
  ),
  admuter: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2"
      />
    </svg>
  ),
  school: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 14l9-5-9-5-9 5 9 5z"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14v6" />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
      />
    </svg>
  ),
  task: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
      />
    </svg>
  ),
  arrow: (
    <svg
      aria-hidden="true"
      className="h-6 w-6"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M19 14l-7 7m0 0l-7-7m7 7V3"
      />
    </svg>
  ),
};

interface MarqueeTileProps {
  project: Project;
  className?: string;
}

/**
 * Single 420x270 project tile for the future marquee rail. It renders one
 * `Project` from the central data module and never invents content or links.
 */
export default function MarqueeTile({ project, className }: MarqueeTileProps) {
  return (
    <article
      className={[
        "group relative flex aspect-[420/270] w-[420px] max-w-full shrink-0 flex-col overflow-hidden",
        "rounded-2xl border p-6",
        project.borderColor,
        `bg-gradient-to-br ${project.gradient}`,
        "transition-colors duration-300 hover:border-white/25 hover:bg-white/[0.02]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-fog">
        {projectIcons[project.icon]}
      </div>

      <h3 className="mt-4 text-xl font-semibold leading-tight text-fog">
        {project.title}
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-fog-secondary">
        {project.description}
      </p>

      <div className="mt-auto flex flex-wrap gap-2 pt-4">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium text-fog-secondary"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}
