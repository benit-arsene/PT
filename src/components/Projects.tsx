"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore, type ReactNode } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import FadeIn from "@/components/motion/FadeIn";
import LiveProjectButton from "@/components/ui/LiveProjectButton";
import { projects, type Project, type ProjectIcon } from "@/data/portfolio";

/**
 * Projects, adapted from Section 5 of the MotionSite reference.
 *
 * The reference sells each card with a three-image composition. Benit has no
 * product screenshots, so the image grid is replaced with a project "mark"
 * panel built from the project's own icon, tags and gradient metadata. Nothing
 * is fabricated: the LisTrack card uses the real logo asset, the others use
 * their existing glyphs.
 */

const markPaths: Record<Exclude<ProjectIcon, "listrack">, ReactNode> = {
  admuter: (
    <>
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
    </>
  ),
  school: (
    <>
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
    </>
  ),
  task: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
    />
  ),
  arrow: (
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M19 14l-7 7m0 0l-7-7m7 7V3"
    />
  ),
};

function ProjectMark({ icon }: { icon: ProjectIcon }) {
  if (icon === "listrack") {
    return (
      <Image
        src="/listrack-logo.png"
        alt=""
        aria-hidden="true"
        width={1024}
        height={1024}
        sizes="(min-width: 768px) 128px, (min-width: 640px) 112px, 80px"
        className="h-full w-full object-contain"
      />
    );
  }

  return (
    <svg
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      {markPaths[icon]}
    </svg>
  );
}

/** Sticky stacking is a desktop/tablet affordance: on phones the cards are
 *  taller than the viewport, so they stay in normal flow. */
const STACKING_QUERY = "(min-width: 768px)";

function subscribeToStacking(callback: () => void) {
  const query = window.matchMedia(STACKING_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

function useStackingEnabled() {
  return useSyncExternalStore(
    subscribeToStacking,
    () => window.matchMedia(STACKING_QUERY).matches,
    () => false
  );
}

interface ProjectCardProps {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  stacking: boolean;
  reducedMotion: boolean;
}

function ProjectCard({
  project,
  index,
  total,
  progress,
  stacking,
  reducedMotion,
}: ProjectCardProps) {
  // Every card shrinks a little more than the one above it, so the stack reads
  // as depth once all cards are stuck in place.
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);
  const stackStyle =
    stacking && !reducedMotion
      ? { scale, top: index * 16 }
      : undefined;

  return (
    <motion.article
      style={stackStyle}
      className="relative mx-auto w-full max-w-[1180px] overflow-hidden rounded-[40px] border-2 border-fog bg-ink p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
    >
      {/* Header: oversized number, project name, action */}
      <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-5">
        <div className="flex min-w-0 items-start gap-3 sm:gap-5 md:gap-6">
          <span
            aria-hidden="true"
            className="display-heading shrink-0 text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.8]"
          >
            {String(index + 1).padStart(2, "0")}
          </span>

          <h3 className="min-w-0 pt-1 font-display text-[clamp(1.35rem,3vw,2.5rem)] font-medium uppercase leading-[1.05] tracking-tight text-fog">
            {project.title}
          </h3>
        </div>

        <LiveProjectButton
          href={project.href}
          label={project.href ? "Live Project" : "Coming Soon"}
          className="uppercase tracking-[0.18em]"
        />
      </div>

      {/* Body: description + stack on the left, project mark on the right */}
      <div className="mt-6 grid gap-3 sm:mt-7 sm:gap-4 md:mt-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-5">
        <div className="flex flex-col justify-between gap-6 rounded-[32px] border border-fog/15 bg-fog/[0.03] p-5 sm:rounded-[40px] sm:p-6 md:rounded-[48px] md:p-7">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-fog-secondary">
              Overview
            </p>
            <p className="mt-3 text-[clamp(0.9rem,1.4vw,1.05rem)] font-light leading-relaxed text-fog/75">
              {project.description}
            </p>
          </div>

          <ul
            aria-label={`${project.title} technologies`}
            className="flex flex-wrap gap-2"
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-fog/15 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-fog-secondary"
              >
                {tag}
              </li>
            ))}
          </ul>
        </div>

        <div
          className={`relative flex min-h-[180px] items-center justify-center overflow-hidden rounded-[32px] border bg-gradient-to-b p-6 sm:min-h-[240px] sm:rounded-[40px] md:min-h-[300px] md:rounded-[48px] ${project.borderColor} ${project.gradient}`}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(215,226,234,0.12),transparent_62%)]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[92%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fog/[0.06]"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[62%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-fog/10"
          />

          <div className="relative flex h-20 w-20 items-center justify-center rounded-[24px] border border-fog/15 bg-ink/70 p-4 text-fog shadow-[0_18px_50px_-20px_rgba(0,0,0,0.9)] sm:h-28 sm:w-28 sm:rounded-[32px] sm:p-5 md:h-32 md:w-32 md:rounded-[36px] md:p-6">
            <ProjectMark icon={project.icon} />
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const listRef = useRef<HTMLOListElement>(null);
  const stacking = useStackingEnabled();
  const prefersReducedMotion = useReducedMotion() ?? false;
  const stacked = stacking && !prefersReducedMotion;
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start start", "end end"],
  });

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 -mt-10 scroll-mt-24 rounded-t-[40px] bg-ink pb-16 pt-20 text-fog sm:-mt-12 sm:rounded-t-[50px] sm:pb-20 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:pb-28 md:pt-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10">
        <FadeIn y={40}>
          <h2
            id="projects-heading"
            className="display-heading text-center text-[clamp(3rem,12vw,10rem)]"
          >
            Projects
          </h2>
        </FadeIn>

        <ol
          ref={listRef}
          className={
            stacked
              ? "mx-auto mt-14 max-w-[1180px] space-y-6 sm:mt-20 md:mt-24 md:space-y-0"
              : "mx-auto mt-14 max-w-[1180px] space-y-6 sm:mt-20 sm:space-y-8 md:mt-24"
          }
        >
          {projects.map((project, index) => (
            <li
              key={project.slug}
              className={
                stacked
                  ? "md:sticky md:top-24 md:flex md:h-[85vh] md:items-start md:justify-center"
                  : undefined
              }
            >
              <ProjectCard
                project={project}
                index={index}
                total={projects.length}
                progress={scrollYProgress}
                stacking={stacking}
                reducedMotion={prefersReducedMotion}
              />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
