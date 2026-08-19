export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-off-white pt-24">
      {/* radial gradient overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(12,79,96,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-4xl px-6 py-20 text-center lg:px-8 lg:py-28">
        {/* Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-orange/30 bg-orange/5 px-4 py-1.5">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-orange">
            Audit · Tax · Advisory
          </span>
        </div>

        {/* Headline */}
        <h1 className="mt-7 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy sm:text-5xl lg:text-6xl">
          <span className="text-orange">Precision-Led</span> Audit, Tax &amp;
          Advisory for Modern Businesses
        </h1>

        {/* Sub-headline */}
        <p className="mt-6 text-lg font-semibold text-navy/70 sm:text-xl">
          Navigating Complexity. Innovating Tomorrow.
        </p>

        {/* Body */}
        <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-charcoal/70">
          Delivering audit, tax, and advisory services with precision,
          innovation, and deep local expertise — built for the businesses
          shaping Nigeria&rsquo;s future.
        </p>

        {/* CTAs */}
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <a
            href="#services"
            className="group inline-flex items-center gap-2 rounded-md bg-orange px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-warm-orange hover:scale-[1.03]"
          >
            Our Services
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 rounded-md border border-navy/20 px-7 py-3.5 text-sm font-bold text-navy transition-all duration-200 hover:border-navy/40 hover:bg-navy/5"
          >
            Corporate Profile
          </a>
        </div>
      </div>
    </section>
  );
}
