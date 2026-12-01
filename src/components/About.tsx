import Image from "next/image";
import AnimatedText from "@/components/motion/AnimatedText";
import FadeIn from "@/components/motion/FadeIn";
import ContactButton from "@/components/ui/ContactButton";
import { about, profile } from "@/data/portfolio";

export default function About() {
  const [intro, journey, perspective] = about.paragraphs;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-24 overflow-x-clip bg-ink py-20 text-fog sm:py-24 lg:py-32"
    >
      {/* Restrained backdrop: one soft emerald bloom, no decorative imagery. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-[24rem] w-[min(24rem,90vw)] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-[140px] sm:h-[32rem] sm:w-[min(32rem,90vw)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section marker */}
        <FadeIn y={-20} duration={0.6}>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-fog-secondary sm:text-[11px] sm:tracking-[0.28em]">
            <p className="flex items-center gap-2.5">
              <span
                aria-hidden="true"
                className="inline-block h-1.5 w-1.5 rounded-full bg-accent"
              />
              02 / About
            </p>
            <p className="text-right">{profile.location}</p>
          </div>
        </FadeIn>

        {/* Centered display heading, statement and CTA */}
        <div className="flex flex-col items-center pt-16 text-center sm:pt-20 md:pt-24">
          <FadeIn y={40}>
            <h2
              id="about-heading"
              className="display-heading whitespace-nowrap text-[clamp(3rem,12vw,10rem)]"
            >
              About Me
            </h2>
          </FadeIn>

          <div className="mt-10 flex w-full flex-col items-center gap-16 sm:mt-14 sm:gap-20 md:mt-16 md:gap-24">
            <FadeIn delay={0.1} y={20} className="w-full">
              <AnimatedText
                text={intro}
                className="mx-auto max-w-[560px] text-[clamp(1rem,2vw,1.35rem)] font-medium leading-relaxed text-fog"
              />
            </FadeIn>

            <FadeIn delay={0.2} y={20}>
              <ContactButton
                href="#contact"
                label="Get In Touch"
                className="uppercase tracking-[0.18em]"
              />
            </FadeIn>
          </div>
        </div>

        {/* Portrait, biography and statistics */}
        <div className="mx-auto mt-20 grid w-full max-w-[1120px] gap-12 border-t border-white/10 pt-12 sm:mt-24 sm:gap-14 md:grid-cols-[240px_minmax(0,1fr)] md:gap-10 lg:mt-28 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-16 lg:pt-16">
          <FadeIn x={-24} y={0} duration={0.8}>
            <figure className="group mx-auto w-full max-w-[280px] md:mx-0 md:max-w-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-white/10 bg-surface-light">
                <Image
                  src="/profile.jpeg"
                  alt="Portrait of Benit Arsene NSHUTIYIMANA"
                  fill
                  sizes="(max-width: 768px) 280px, (max-width: 1024px) 240px, 300px"
                  quality={95}
                  className="scale-[1.02] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-ink via-ink/85 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-accent-light sm:text-[10px]">
                    Portrait
                  </span>
                  <p className="mt-1.5 text-balance font-display text-[13px] font-semibold uppercase leading-snug tracking-[0.06em] text-fog sm:text-sm lg:text-base">
                    {profile.name}
                  </p>
                  <p className="mt-1 text-balance text-[9px] uppercase leading-relaxed tracking-[0.16em] text-fog-secondary sm:text-[10px] lg:text-[11px]">
                    {profile.title}
                  </p>
                </figcaption>
              </div>
            </figure>
          </FadeIn>

          <div className="flex min-w-0 flex-col gap-10 lg:gap-12">
            <div className="space-y-5 sm:space-y-6">
              <FadeIn y={20}>
                <p className="max-w-[600px] text-sm leading-relaxed text-fog-secondary sm:text-base sm:leading-7 lg:text-[17px] lg:leading-8">
                  {journey}
                </p>
              </FadeIn>
              <FadeIn delay={0.1} y={20}>
                <p className="max-w-[600px] text-sm leading-relaxed text-fog-secondary sm:text-base sm:leading-7 lg:text-[17px] lg:leading-8">
                  {perspective}
                </p>
              </FadeIn>
            </div>

            <FadeIn delay={0.15} y={20}>
              <dl className="grid grid-cols-3 border-t border-white/10 pt-6 sm:pt-8">
                {about.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse gap-2 border-l border-white/10 px-3 first:border-l-0 first:pl-0 sm:px-5"
                  >
                    <dt className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.18em] text-fog-secondary sm:text-[10px]">
                      {stat.label}
                    </dt>
                    <dd className="font-display text-2xl font-black leading-none tracking-tight text-fog sm:text-3xl lg:text-4xl">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
