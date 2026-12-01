"use client";

import AnimatedText from "@/components/motion/AnimatedText";
import FadeIn from "@/components/motion/FadeIn";
import Magnet from "@/components/motion/Magnet";
import ContactButton from "@/components/ui/ContactButton";
import { about, profile } from "@/data/portfolio";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

export default function Hero() {
  const [years, projects] = about.stats;

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-svh flex-col overflow-x-clip bg-ink text-fog"
    >
      {/* Background: emerald glow, fine grid and a single horizon line. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(#d7e2ea 1px, transparent 1px), linear-gradient(90deg, #d7e2ea 1px, transparent 1px)",
            backgroundSize: "88px 88px",
          }}
        />
        <div className="absolute -top-48 right-[-15%] h-[34rem] w-[34rem] rounded-full bg-accent/10 blur-[150px] sm:h-[42rem] sm:w-[42rem]" />
        <div className="absolute bottom-[-20%] left-[-15%] h-[24rem] w-[24rem] rounded-full bg-accent/5 blur-[130px]" />
        <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-5 pt-28 pb-8 sm:px-8 sm:pt-32 sm:pb-10 lg:px-12 lg:pt-36 lg:pb-12">
        {/* Meta line */}
        <FadeIn y={-20} duration={0.6}>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-fog-secondary sm:text-[11px] sm:tracking-[0.28em]">
            <p className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              {profile.location}
            </p>
            <p className="hidden text-right sm:block">
              {years.value} {years.label} / {projects.value} {projects.label}
            </p>
          </div>
        </FadeIn>

        {/* Display intro */}
        <FadeIn delay={0.15} y={40}>
          <h1
            id="hero-heading"
            className="display-heading mt-10 whitespace-nowrap text-[clamp(2.1rem,10.8vw,10rem)] sm:mt-12 lg:mt-16"
          >
            HI, I&apos;M BENIT
          </h1>
        </FadeIn>

        {/* Supporting identity */}
        <FadeIn delay={0.3} y={20}>
          <div className="mt-7 flex flex-col gap-3 border-l-2 border-accent/60 pl-4 sm:mt-8 lg:mt-10 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-fog sm:text-sm sm:tracking-[0.28em]">
              {profile.name}
            </p>
            <p className="text-xs uppercase tracking-[0.18em] text-fog-secondary sm:text-[13px] lg:text-right">
              {profile.title}
            </p>
          </div>
        </FadeIn>

        {/* Closing row: description + actions */}
        <div className="mt-auto grid gap-8 pt-14 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pt-20">
          <FadeIn delay={0.35} y={20} className="max-w-md">
            <p className="text-sm leading-relaxed text-fog-secondary sm:text-base sm:leading-7">
              {profile.heroIntro}
            </p>
          </FadeIn>

          <FadeIn
            delay={0.5}
            y={20}
            className="flex flex-col gap-3 sm:flex-row sm:items-center lg:justify-end"
          >
            <Magnet padding={100} strength={7} className="w-full sm:w-auto">
              <a
                href="#projects"
                className={[
                  "group inline-flex w-full items-center justify-center gap-3 rounded-full bg-accent px-6 py-3.5",
                  "text-sm font-semibold uppercase tracking-[0.18em] text-ink sm:text-base",
                  "transition-colors duration-300 hover:bg-accent-light sm:w-auto sm:px-8",
                  focusRing,
                ].join(" ")}
              >
                View Projects
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
            </Magnet>

            <ContactButton
              href="#contact"
              label="Get In Touch"
              className="w-full uppercase tracking-[0.18em] sm:w-auto sm:px-8 sm:py-3.5"
            />
          </FadeIn>
        </div>

        {/* Scroll-revealed professional statement */}
        <div className="mt-10 border-t border-white/10 pt-5 sm:mt-12 sm:pt-6">
          <AnimatedText
            text="From wireframes to deployment, I care about every layer of the stack and every pixel on the screen."
            className="max-w-3xl text-[11px] uppercase leading-relaxed tracking-[0.2em] text-fog-secondary sm:text-xs"
          />
        </div>
      </div>
    </section>
  );
}
