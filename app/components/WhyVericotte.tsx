"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const FEATURES = [
  {
    title: "Certified Professionals",
    description:
      "Experienced chartered accountants and professionals delivering audit, tax, and advisory services grounded in professional standards, technical rigour, and practical business understanding.",
  },
  {
    title: "Smarter and Faster Ways of Working",
    description:
      "We use technology and modern tools where they create genuine value — improving efficiency, visibility, communication, and the quality of our work.",
  },
  {
    title: "Industry Insight",
    description:
      "Experience across financial services, fintech, oil & gas, consumer goods, education, NGOs, and other sectors — enabling solutions shaped around the realities of each business.",
  },
  {
    title: "Proactive Counsel",
    description:
      "We look beyond today's numbers to identify emerging risks, uncover opportunities, and help our clients make better decisions before problems become costly.",
  },
  {
    title: "Transparent Pricing",
    description: "Clear scope. Clear deliverables. Clear fees.",
  },
  {
    title: "Fresh Thinking. Proven Experience.",
    description:
      "We bring fresh perspectives, entrepreneurial energy, and a forward-looking approach together with years of professional experience and international exposure.",
  },
];

export default function WhyVericotte() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section
      id="why"
      ref={ref}
      className="relative overflow-hidden bg-navy px-6 py-24 noise lg:px-8 lg:py-32"
    >
      {/* Subtle gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_80%,rgba(12,79,96,0.4)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Header */}
        <div className="reveal mb-16 max-w-2xl">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            Why Choose Vericotte
          </span>
          <h2 className="mt-2 text-3xl font-extrabold leading-tight text-white lg:text-4xl">
            Built Different. Built for What&rsquo;s Next.
          </h2>
        </div>

        {/* Feature grid */}
        <div className="reveal-stagger grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => (
            <div
              key={feature.title}
              className="reveal group glass rounded-xl px-7 py-8 transition-all duration-300 hover:border-orange/40 hover:shadow-[0_0_30px_rgba(234,93,5,0.12)]"
            >
              {/* Orange dot */}
              <div className="mb-4 h-2.5 w-2.5 rounded-full bg-orange transition-transform duration-300 group-hover:scale-150" />

              <h3 className="mb-2 text-base font-bold text-white">
                {feature.title}
              </h3>
              <p className="text-sm leading-relaxed text-white/55">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
