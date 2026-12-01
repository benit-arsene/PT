"use client";

import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import FadeIn from "@/components/motion/FadeIn";
import { profile } from "@/data/portfolio";

/**
 * Contact closing panel.
 *
 * The MotionSite reference ends at Projects and defines no Contact section, so
 * this is an adaptation rather than a reproduction: the section marker, display
 * heading and border-2 fog-framed panel follow the language already used by
 * About, Skills and Projects. EmailJS, field names and contact data are kept
 * exactly as they were.
 */

const contactInfo = [
  {
    label: "Email",
    value: "takeoffbenit123@gmail.com",
    href: "mailto:takeoffbenit123@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+250 799 347 619",
    href: "tel:+250799347619",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
  },
  {
    label: "Location",
    value: "Kigali, Rwanda",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/benit-arsene",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:takeoffbenit123@gmail.com",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/70 " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-ink";

const fieldClasses =
  "w-full min-h-12 rounded-2xl border border-fog/20 bg-ink/60 px-4 py-3 text-base " +
  "text-fog placeholder:text-fog-secondary/50 transition-colors duration-200 " +
  "focus:border-accent/60 focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-accent/70 focus-visible:ring-offset-2 focus-visible:ring-offset-ink " +
  "sm:text-sm";

const labelClasses =
  "mb-2 block font-mono text-[10px] uppercase tracking-[0.22em] text-fog-secondary";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const successTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clean up the auto-dismiss timeout on unmount
  useEffect(() => {
    return () => {
      if (successTimeoutRef.current) {
        clearTimeout(successTimeoutRef.current);
      }
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(false);
    setErrorMessage("");

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setError(true);
      setErrorMessage(
        "Contact form is not configured yet. Please set up EmailJS credentials in your .env.local file."
      );
      setLoading(false);
      return;
    }

    try {
      const form = e.target as HTMLFormElement;
      const result = await emailjs.sendForm(
        serviceId,
        templateId,
        form,
        publicKey
      );

      if (result.text === "OK") {
        setSuccess(true);
        form.reset();
        successTimeoutRef.current = setTimeout(() => setSuccess(false), 6000);
      }
    } catch (err) {
      setError(true);
      if (err instanceof Error) {
        const msg = err.message.toLowerCase();
        if (msg.includes("network") || msg.includes("fetch")) {
          setErrorMessage("Network error. Please check your internet connection and try again.");
        } else if (msg.includes("invalid") || msg.includes("not found")) {
          setErrorMessage("Invalid EmailJS configuration. Please check your credentials.");
        } else {
          setErrorMessage(err.message);
        }
      } else {
        setErrorMessage("Something went wrong. Please try again later.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-24 bg-ink pb-20 pt-20 text-fog sm:pb-24 sm:pt-24 md:pb-28 md:pt-28"
    >
      {/* Restrained backdrop. The containment wrapper plus a viewport-relative
          width keeps the bloom inside the section, so it can no longer widen
          the document at 320px/375px. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/4 h-[22rem] w-[min(22rem,80vw)] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[140px] sm:h-[28rem] sm:w-[min(28rem,80vw)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 md:px-10">
        {/* Section marker */}
        <FadeIn y={-20} duration={0.6}>
          <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 font-mono text-[10px] uppercase tracking-[0.24em] text-fog-secondary sm:text-[11px] sm:tracking-[0.28em]">
            <p className="flex items-center gap-2.5 whitespace-nowrap">
              <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
              06 / Contact
            </p>
            <p className="text-right">{profile.location}</p>
          </div>
        </FadeIn>

        <FadeIn delay={0.05} y={40}>
          <h2
            id="contact-heading"
            className="display-heading mt-16 text-center text-[clamp(3rem,12vw,10rem)] sm:mt-20 md:mt-24"
          >
            Contact
          </h2>
        </FadeIn>

        {/* Closing panel: contact details and the form share one framed card,
            echoing the border-2 panels used by Projects. */}
        <FadeIn delay={0.1} y={30}>
          <div className="mx-auto mt-12 w-full max-w-[1180px] overflow-hidden rounded-[40px] border-2 border-fog bg-ink p-4 sm:mt-16 sm:rounded-[50px] sm:p-6 md:mt-20 md:rounded-[60px] md:p-8">
            <div className="grid gap-4 sm:gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              {/* Details */}
              <div className="flex flex-col justify-between gap-8 rounded-[32px] border border-fog/15 bg-fog/[0.03] p-5 sm:rounded-[40px] sm:p-7 md:rounded-[48px] md:p-8">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-accent-light">
                    Say hello
                  </p>
                  <p className="mt-4 max-w-[420px] text-[clamp(0.95rem,1.6vw,1.15rem)] font-light leading-relaxed text-fog/75">
                    Have a project in mind or just want to say hello? I&apos;d love to hear
                    from you! Let&apos;s build something amazing together.
                  </p>

                  <ul className="mt-8 border-b border-white/10">
                    {contactInfo.map((item) => {
                      const content = (
                        <>
                          <span
                            aria-hidden="true"
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-fog/15 bg-ink/60 text-accent-light transition-colors duration-200 group-hover:border-accent/40 group-hover:text-accent"
                          >
                            {item.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-fog-secondary">
                              {item.label}
                            </span>
                            <span className="mt-1 block break-words font-display text-sm font-medium tracking-wide text-fog transition-colors duration-200 group-hover:text-accent-light sm:text-base">
                              {item.value}
                            </span>
                          </span>
                          {item.href && (
                            <svg
                              aria-hidden="true"
                              className="ml-auto hidden h-4 w-4 shrink-0 text-fog-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent-light sm:block"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 17L17 7M17 7H9M17 7v8" />
                            </svg>
                          )}
                        </>
                      );

                      return (
                        <li key={item.label} className="border-t border-white/10">
                          {item.href ? (
                            <a
                              href={item.href}
                              className={`group flex min-h-16 items-center gap-3 rounded-xl py-3 transition-colors duration-200 sm:gap-4 ${focusRing}`}
                            >
                              {content}
                            </a>
                          ) : (
                            <div className="group flex min-h-16 items-center gap-3 py-3 sm:gap-4">
                              {content}
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-fog-secondary">
                    Follow Me
                  </p>
                  <div className="mt-3 flex gap-3">
                    {socialLinks.map((social) => (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex h-11 w-11 items-center justify-center rounded-full border border-fog/20 text-fog-secondary transition-colors duration-200 hover:border-accent/50 hover:bg-accent/10 hover:text-accent-light ${focusRing}`}
                        aria-label={social.name}
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Form */}
              <div className="rounded-[32px] border border-fog/15 bg-fog/[0.03] p-5 sm:rounded-[40px] sm:p-7 md:rounded-[48px] md:p-8">
                {success ? (
                  <div
                    role="status"
                    aria-live="polite"
                    className="flex h-full min-h-[320px] flex-col items-center justify-center text-center"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-accent/40 bg-accent/15">
                      <svg
                        aria-hidden="true"
                        className="h-7 w-7 text-accent-light"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-medium uppercase tracking-tight text-fog">
                      Message Sent!
                    </h3>
                    <p className="mt-2 max-w-[320px] text-sm leading-relaxed text-fog-secondary">
                      Thank you! I&apos;ll get back to you as soon as possible.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (successTimeoutRef.current) clearTimeout(successTimeoutRef.current);
                        setSuccess(false);
                      }}
                      className={`mt-7 inline-flex min-h-11 items-center justify-center rounded-full border border-fog/30 px-5 py-2.5 text-sm font-medium text-fog transition-colors duration-200 hover:border-fog hover:bg-fog/10 ${focusRing}`}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className={labelClasses}>
                          Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          placeholder="Your name"
                          required
                          autoComplete="name"
                          className={fieldClasses}
                        />
                      </div>
                      <div>
                        <label htmlFor="email" className={labelClasses}>
                          Email
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="your@email.com"
                          required
                          autoComplete="email"
                          className={fieldClasses}
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="subject" className={labelClasses}>
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        placeholder="What's this about?"
                        required
                        className={fieldClasses}
                      />
                    </div>

                    <div>
                      <label htmlFor="message" className={labelClasses}>
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell me about your project..."
                        required
                        className={`${fieldClasses} resize-none`}
                      />
                    </div>

                    {error && (
                      <div
                        role="alert"
                        className="flex items-start gap-3 rounded-2xl border border-red-500/30 bg-red-500/10 p-4"
                      >
                        <svg
                          aria-hidden="true"
                          className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <p className="text-sm text-red-300">{errorMessage}</p>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading}
                      className={`flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-primary-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 disabled:active:scale-100 ${focusRing}`}
                    >
                      {loading ? (
                        <>
                          <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message
                          <svg
                            aria-hidden="true"
                            className="h-4 w-4"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                          </svg>
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
