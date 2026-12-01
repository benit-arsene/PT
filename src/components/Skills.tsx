import FadeIn from "@/components/motion/FadeIn";
import { skillGroups } from "@/data/portfolio";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink py-20 text-fog sm:py-24 lg:py-32"
    >
      {/* Restrained backdrop: one soft emerald bloom on the right. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute right-0 top-1/3 h-[24rem] w-[min(24rem,90vw)] rounded-full bg-accent/[0.05] blur-[150px] sm:h-[30rem] sm:w-[min(30rem,90vw)]" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section marker */}
        <FadeIn y={-20} duration={0.6}>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-fog-secondary sm:text-[11px] sm:tracking-[0.28em]">
            <p className="flex shrink-0 items-center gap-2.5 whitespace-nowrap">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              03 / Skills
            </p>
            <p className="hidden text-right sm:block">Tools &amp; Technologies</p>
          </div>
        </FadeIn>

        {/* Display heading */}
        <FadeIn delay={0.1} y={40}>
          <h2
            id="skills-heading"
            className="display-heading mt-16 text-center text-[clamp(3rem,12vw,10rem)] sm:mt-20 md:mt-24"
          >
            Skills
          </h2>
        </FadeIn>

        {/* Numbered index of the real skill groups */}
        <div className="mx-auto mt-16 max-w-[1120px] border-b border-white/10 sm:mt-20 md:mt-28">
          {skillGroups.map((group, index) => (
            <FadeIn key={group.title} delay={index * 0.08} y={24}>
              <div className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 border-t border-white/10 py-8 sm:grid-cols-[3.5rem_minmax(0,1fr)] sm:gap-x-6 sm:py-10 md:grid-cols-[5rem_minmax(0,1fr)] md:gap-x-8 lg:grid-cols-[7.5rem_minmax(0,1fr)] lg:gap-x-12 lg:py-12">
                <span
                  aria-hidden="true"
                  className="font-display text-3xl font-black leading-none tracking-tight text-white/20 sm:text-4xl md:text-5xl lg:text-6xl"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>

                <div className="lg:grid lg:grid-cols-[minmax(0,220px)_minmax(0,1fr)] lg:gap-12">
                  <h3 className="border-l-2 border-accent/40 pl-3 font-display text-xl font-semibold uppercase leading-tight tracking-[0.02em] text-fog sm:text-2xl lg:text-[1.75rem]">
                    {group.title}
                  </h3>

                  <ul className="mt-4 flex flex-wrap gap-2 sm:mt-5 lg:mt-0">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-fog-secondary sm:px-3.5 sm:py-1.5 sm:text-sm"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
