import FadeIn from "@/components/motion/FadeIn";
import { services } from "@/data/portfolio";

/**
 * Light editorial panel adapted from Section 4 of the MotionSite reference:
 * rounded top edge, oversized centered heading, and a numbered service list
 * separated by hairlines. Deliberately monochrome so it contrasts with the
 * dark Skills index directly above it.
 */
export default function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="relative scroll-mt-24 rounded-t-[40px] bg-white py-20 text-ink sm:rounded-t-[50px] sm:py-24 md:rounded-t-[60px] md:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10">
        <FadeIn y={40}>
          <h2
            id="services-heading"
            className="text-center font-display text-[clamp(3rem,12vw,10rem)] font-black uppercase leading-none tracking-tight text-ink"
          >
            Services
          </h2>
        </FadeIn>

        <ol className="mx-auto mt-16 max-w-5xl border-b border-ink/15 sm:mt-20 md:mt-28">
          {services.map((service, index) => (
            <li key={service.name} className="border-t border-ink/15">
              <FadeIn delay={index * 0.1} y={24}>
                <div className="grid grid-cols-[3.75rem_minmax(0,1fr)] items-start gap-4 py-8 sm:grid-cols-[5rem_minmax(0,1fr)] sm:gap-8 sm:py-10 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-12 md:py-12 lg:grid-cols-[10rem_minmax(0,1fr)]">
                  <span
                    aria-hidden="true"
                    className="font-display text-[clamp(3rem,10vw,8.75rem)] font-black leading-[0.8] tracking-tight text-ink"
                  >
                    {service.number}
                  </span>

                  <div className="pt-1 sm:pt-2">
                    <h3 className="font-display text-[clamp(1rem,2.2vw,2.1rem)] font-medium uppercase leading-tight tracking-tight text-ink">
                      {service.name}
                    </h3>
                    <p className="mt-3 max-w-2xl text-[clamp(0.85rem,1.6vw,1.25rem)] font-light leading-relaxed text-ink/60 sm:mt-4">
                      {service.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
