"use client";

import { useScrollReveal } from "@/app/hooks/useScrollReveal";

const DIRECTION_CARDS = [
  {
    title: "Our Vision",
    text: "To be a leading professional services firm, trusted to simplify complexity, enable better decisions, and help businesses build a more successful and sustainable future.",
  },
  {
    title: "Our Mission",
    text: "To deliver trusted audit, tax, and advisory solutions by combining professional expertise, industry insight, technology, and innovative thinking to help our clients comply, improve, and grow.",
  },
  {
    title: "Our Promise",
    text: "We make complexity simpler and progress achievable — bringing clarity, practical solutions, and a commitment to stand with our clients through every challenge and opportunity.",
  },
];

export default function AboutSection() {
  const ref = useScrollReveal<HTMLElement>();

  return (
    <section id="about" ref={ref} className="relative">
      <div className="grid lg:grid-cols-2">
        {/* Left — Dark teal panel */}
        <div className="bg-teal px-8 py-20 lg:px-16 lg:py-28">
          <div className="reveal mx-auto max-w-lg">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-orange" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
                Who We Are
              </span>
            </div>

            <p className="mb-4 text-sm leading-relaxed text-white/65">
              Vericotte is a technology-driven professional services firm
              delivering audit, tax, and advisory solutions to forward-thinking
              organisations. We operate at the intersection of financial
              precision, regulatory intelligence, and strategic insight—supporting
              businesses navigating increasingly complex financial landscapes.
            </p>
            <p className="mb-8 text-sm leading-relaxed text-white/65">
              Our approach is deliberate: rigorous in execution, analytical in
              thinking, and aligned with global standards.
            </p>

            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-md bg-orange px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:bg-warm-orange hover:scale-[1.03]"
            >
              Learn More
              <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>
        </div>

        {/* Right — Off-white panel */}
        <div className="bg-off-white px-8 py-20 lg:px-16 lg:py-28">
          <div className="reveal mx-auto max-w-lg">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/50">
              Our Direction
            </span>
            <h3 className="mb-8 mt-2 text-3xl font-extrabold leading-tight text-navy lg:text-4xl">
              Purpose-Driven.
              <br />
              Results-Oriented.
            </h3>

            <div className="reveal-stagger space-y-5">
              {DIRECTION_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="reveal rounded-lg border-l-4 border-orange bg-white px-6 py-5 shadow-sm"
                >
                  <h4 className="mb-1.5 text-sm font-bold text-navy">
                    {card.title}
                  </h4>
                  <p className="text-sm leading-relaxed text-charcoal/70">
                    {card.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
