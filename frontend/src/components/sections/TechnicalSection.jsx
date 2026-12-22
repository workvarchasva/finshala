import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { DotsGrid } from "@/components/shared/Graphics";
import { ArrowLink } from "@/components/shared/Buttons";
import { IMAGES } from "@/data/content";

const CARDS = [
  {
    level: "Beginner",
    title: "Learn Finance Fundamentals",
    desc: "Build unshakeable foundations — time value of money, financial statements and how markets price risk.",
    image: IMAGES.classroom,
    imageAlt: "Students learning finance in a classroom",
  },
  {
    level: "Intermediate",
    title: "Master Valuation & Risk Models",
    desc: "From DCF and comparables to VaR and hedging — learn the models hiring managers and the FRM exam actually test.",
    image: IMAGES.marketWall,
    imageAlt: "Market data screens used for risk analysis",
  },
  {
    level: "Advanced",
    title: "Develop Corporate Finance Expertise",
    desc: "Apply capital budgeting, capital structure and payout policy to the decisions boards actually make.",
    image: IMAGES.boardroom,
    imageAlt: "Corporate finance professionals meeting in a boardroom",
  },
];

export default function TechnicalSection() {
  return (
    <section className="px-3 py-8 sm:px-5" data-testid="technical-analysis-section">
      <div className="noise relative mx-auto max-w-none overflow-hidden rounded-[32px] bg-forest p-7 text-white sm:rounded-[40px] sm:p-12 lg:p-16">
        <DotsGrid className="pointer-events-none absolute right-8 top-8 h-28 w-28 opacity-50" />
        <div
          className="pointer-events-none absolute -left-32 bottom-0 h-72 w-72 rounded-full bg-mint/10 blur-[90px]"
          aria-hidden="true"
        />
        <SectionHeading
          dark
          title={
            <>
              Learn Finance with <span className="text-mint">Risk Management</span>
            </>
          }
          subtitle="Stop memorising. Learn to read financial statements, measure risk and build models the way finance teams actually work."
        />
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {CARDS.map((c, i) => (
            <Reveal key={c.title} delay={i * 0.1} className="h-full">
              <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white p-6 text-ink transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_18px_45px_rgba(4,20,30,0.2)]">
                <div className="-mx-6 -mt-6 mb-5 h-40 overflow-hidden rounded-t-2xl">
                  <img
                    src={c.image}
                    alt={c.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="self-start rounded-full bg-cream px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.2em] text-mint-dark">
                  {c.level}
                </span>
                <h3 className="mt-4 text-xl font-extrabold tracking-tight text-ink">{c.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-sage">{c.desc}</p>
                <div className="mt-5">
                  <ArrowLink to="/courses" dark>
                    View curriculum
                  </ArrowLink>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
