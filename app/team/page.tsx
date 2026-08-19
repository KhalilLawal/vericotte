import Link from "next/link";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the leadership team behind Vericotte — seasoned professionals with global experience across audit, tax, advisory, and technology.",
};

const TEAM = [
  {
    name: "Dimeji Lawal",
    credentials: "BSc Finance · ACA",
    title: "Managing Partner",
    department: "Audit & Assurance",
    bio: "Dimeji is a professional services leader with more than a decade of experience spanning audit, advisory, business analysis, and technology-enabled transformation. A former Manager at PricewaterhouseCoopers (PwC) who has worked across banking and financial services, fintech, oil & gas and energy, consumer and retail, manufacturing, education, and not-for-profit organisations in addition to international experience and exposure to US practice environment through BerryDunn in New York. His career also includes extensive experience at Kreston Pedabo and SAPRO, bringing together local and international perspectives to help organisations navigate complexity, strengthen performance, and make better decisions.",
    credentials_detail: [
      "BSc Finance — University of Ilorin",
      "ACA — Institute of Chartered Accountants of Nigeria (ICAN)",
      "Associate — Nigerian Institute of Management (Chartered)",
      "MBA, Artificial Intelligence — Nexford University (In View)",
    ],
    locations: ["Lagos", "New York"],
  },
  {
    name: "Abdul-Matin Gbadegesin",
    credentials: "BSc · MSc · MBA",
    title: "Partner, Business Advisory",
    department: "Advisory",
    bio: "Strategist and Business Transformation Consultant with a track record across Technology, EPC, Finance, Logistics, and Oil & Gas. Extensive cross-border experience in Nigeria, Kenya, and Brazil.",
    credentials_detail: [
      "BSc Accounting",
      "MSc Management — University of Lagos",
      "MBA — National Open University of Nigeria",
      "CFI & University of Minnesota Certifications",
    ],
    locations: ["Lagos", "Nairobi", "São Paulo"],
  },
  {
    name: "Sheu Olatunji",
    credentials: "BSc · APICS-CSCP · PMP",
    title: "Partner, Technology Consulting",
    department: "Technology",
    bio: "Over two decades of digital transformation and enterprise architecture expertise. Career includes pivotal roles at Thermo Fisher Scientific, Amazon, Maersk, and Adecco Group across Nigeria and the United Kingdom.",
    credentials_detail: [
      "BSc Finance — University of Ilorin",
      "Certified Supply Chain Professional (APICS-CSCP)",
      "Project Management Professional (PMP)",
      "Certified Scrum Master · Scrum Product Owner",
    ],
    locations: ["Lagos", "London"],
  },
  {
    name: "Fatimah Lawal",
    credentials: "BSc · ACA",
    title: "Lead, Corporate Accounting Services",
    department: "Accounting",
    bio: "Leads the Corporate Accounting Services unit with relentless commitment to quality. Significant contributions across professional services, entertainment, hospitality, and real estate.",
    credentials_detail: ["BSc Finance — University of Ilorin", "ACA (ICAN)"],
    locations: ["Lagos"],
  },
  {
    name: "Adeoye Hafeez Abiola",
    credentials: "BSc · ACA · ITS",
    title: "Lead, Tax Compliance & Advisory",
    department: "Tax",
    bio: "Distinguished tax professional covering compliance, transfer pricing, and international taxation. Recognized specialist in multi-jurisdiction tax regimes across Nigeria, Kenya, Ghana, Zambia, and DRC.",
    credentials_detail: [
      "BSc Business Administration",
      "ACA (ICAN)",
      "International Tax Specialist (ITS)",
    ],
    locations: ["Lagos", "Nairobi", "Accra"],
  },
];

const DEPT_COLORS: Record<string, string> = {
  "Audit & Assurance": "bg-cyan/10 text-cyan border-cyan/20",
  Advisory: "bg-orange/10 text-orange border-orange/20",
  Technology: "bg-amber/10 text-amber border-amber/20",
  Accounting: "bg-teal/20 text-teal border-teal/30",
  Tax: "bg-warm-orange/10 text-warm-orange border-warm-orange/20",
};

export default function TeamPage() {
  return (
    <main className="bg-off-white min-h-screen">
      <Navbar />

      {/* ── Hero ── */}
      <section className="relative overflow-hidden bg-navy pt-32 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_-10%,rgba(10,159,191,0.2)_0%,transparent_55%)] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-orange/40 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-orange mb-4">
              The People Behind the Work
            </p>
            <h1 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-white lg:text-6xl">
              Our Leadership
              <br />
              <span className="text-white/30">Team.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-white/55 max-w-lg">
              A diverse blend of local insight and global experience — united by
              a single commitment to your success.
            </p>
          </div>

          {/* Stats strip */}
          <div className="mt-14 grid grid-cols-2 gap-3 border-t border-white/10 pt-10 sm:gap-4 lg:grid-cols-4">
            {[
              { value: "3", label: "Professional Leaders" },
              { value: "30+", label: "Years of Combined Experience" },
              {
                value: "4",
                label: "Countries of International Experience",
              },
              { value: "11", label: "Sectors Served" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-4 sm:px-5 sm:py-5"
              >
                <p className="text-2xl font-extrabold text-orange sm:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[10px] font-semibold uppercase leading-snug tracking-wider text-white/40 sm:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team Grid ── */}
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {TEAM.map((member) => (
            <div
              key={member.name}
              className="group relative flex flex-col overflow-hidden rounded-2xl bg-white border border-navy/8 shadow-sm shadow-navy/5 hover:shadow-xl hover:shadow-navy/10 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Header bar — department & locations */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/8 bg-off-white px-6 py-4">
                <span
                  className={`inline-block rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest ${DEPT_COLORS[member.department]}`}
                >
                  {member.department}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {member.locations.map((loc) => (
                    <span
                      key={loc}
                      className="rounded-full bg-navy/5 px-2.5 py-0.5 text-[10px] font-semibold text-navy/60"
                    >
                      {loc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Content */}
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-1 flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-lg font-extrabold tracking-tight text-navy">
                      {member.name}
                    </h2>
                    <p className="text-[11px] font-semibold text-charcoal/50 mt-0.5">
                      {member.credentials}
                    </p>
                  </div>
                </div>
                <p className="mt-0.5 text-xs font-bold uppercase tracking-[0.15em] text-orange">
                  {member.title}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-charcoal/65 flex-1">
                  {member.bio}
                </p>

                {/* Credentials list */}
                <div className="mt-5 border-t border-navy/8 pt-4">
                  <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-charcoal/30">
                    Qualifications
                  </p>
                  <ul className="space-y-1">
                    {member.credentials_detail.map((c) => (
                      <li
                        key={c}
                        className="flex items-start gap-2 text-[11px] text-charcoal/60"
                      >
                        <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-orange" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Values stripe ── */}
      <section className="bg-navy py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-orange mb-3">
              Our Edge
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-white">
              Diverse by design,
              <br />
              <span className="text-white/30">united by purpose.</span>
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3 lg:gap-12">
            {[
              {
                title: "Global Standards. Local Understanding.",
                body: "Our experience spans leading professional-services firms and international engagements, giving us a broader perspective on how businesses operate. We bring that perspective to the realities of Nigerian businesses—combining international rigour with practical local understanding.",
              },
              {
                title: "Senior Minds. Direct Access.",
                body: "We believe clients should have access to the people responsible for their work. Our structure keeps senior professionals close to the engagement, enabling faster decisions, deeper understanding, and advice that is grounded in the client's actual business.",
              },
              {
                title: "Professional Expertise. Technology-Enabled Delivery.",
                body: "We combine established professional disciplines with data, technology, and emerging AI capabilities to make our work more efficient, insightful, and practical. The result is not technology for its own sake, but better information, clearer decisions, and stronger outcomes.",
              },
            ].map((item) => (
              <div key={item.title} className="border-l border-orange/30 pl-6">
                <h3 className="text-base font-bold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/50">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="bg-off-white py-20">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            Want to be part of this team?
          </h2>
          <p className="mt-3 text-sm text-charcoal/60">
            We are always looking for exceptional professionals to join us.
          </p>
          <Link
            href="/careers"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-orange px-8 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:bg-warm-orange hover:scale-105"
          >
            View Open Roles →
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
