import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import TechnicalSection from "@/components/sections/TechnicalSection";
import PartnerStrip from "@/components/sections/PartnerStrip";
// import CommunitySection from "@/components/sections/CommunitySection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
// import CtaBanner from "@/components/sections/CtaBanner";
import Reveal from "@/components/shared/Reveal";
import { CATEGORIES } from "../data/content";

/*
const TAG_COLORS = {
  "FRM PREP": "bg-mint text-white",
  "CASE CLASS": "bg-mintlight text-forest",
  WORKSHOP: "bg-mint/20 text-mint",
  CAREER: "bg-mintlight text-forest",
  "MOCK DEBRIEF": "bg-mint text-white",
  REVISION: "bg-mint/20 text-mint",
};

function LiveSessions() {
  const [day, setDay] = useState("Mon");
  const list = SESSIONS.filter((s) => s.day === day);
  return (
    <section className="bg-white py-16 sm:py-20" data-testid="live-sessions">
      <div className="mx-auto max-w-none px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Live Learning Desk"
          title={
            <>
              Members-Only <span className="text-mint-dark">Live Classes</span>
            </>
          }
          subtitle="Daily doubt sessions, case classes and revision — learn with our mentors in real time."
        />
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {SESSION_DAYS.map((d) => (
            <button
              key={d}
              onClick={() => setDay(d)}
              data-testid={`session-tab-${d.toLowerCase()}`}
              className={`rounded-full px-5 py-2 text-sm font-extrabold transition-all duration-200 ${
                day === d ? "bg-forest text-mint" : "bg-cream text-sage hover:text-forest"
              }`}
            >
              {d}
            </button>
          ))}
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((s, i) => (
            <Reveal key={s.title + s.time} delay={i * 0.05}>
              <div className="flex gap-4 rounded-2xl border border-forest/10 bg-white p-4 shadow-[0_2px_14px_rgba(13,58,87,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_16px_40px_rgba(13,58,87,0.1)]">
                <img
                  src={s.img}
                  alt={s.host}
                  loading="lazy"
                  className="h-20 w-20 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0">
                  <span
                    className={`rounded px-2 py-0.5 text-[9px] font-extrabold tracking-widest ${TAG_COLORS[s.tag] || "bg-mint/20 text-mint"}`}
                  >
                    {s.tag}
                  </span>
                  <h3 className="mt-1.5 truncate text-sm font-extrabold text-ink">{s.title}</h3>
                  <p className="mt-0.5 text-xs text-sage">
                    {s.host} · {s.time}
                  </p>
                  <a
                    href="#"
                    onClick={(e) => e.preventDefault()}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-mint-dark hover:underline"
                  >
                    Join Live <ArrowRight size={12} />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs font-semibold text-sage">
          <Radio size={14} className="text-mint-dark" />
          Live classes are a membership feature — sample week shown.
        </p>
      </div>
    </section>
  );
}
*/

export default function Services() {
  return (
    <>
      <PageHeader
        title={
          <>
            Our <span className="text-mint">services</span>
          </>
        }
        subtitle="Industry-focused courses and practical learning for aspiring finance professionals."
      />

      <section
        className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
        data-testid="category-grid"
      >
        <SectionHeading
          title={
            <>
              Our Learning <span className="text-mint-dark">Categories</span>
            </>
          }
          subtitle="Six disciplines, one institute — from risk management to valuation."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map(({ title, Icon, desc }, i) => (
            <Reveal key={title} delay={(i % 3) * 0.07}>
              <div className="flex h-full items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-[0_2px_14px_rgba(13,58,87,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-mint/50">
                <div>
                  <h3 className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
                    {title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-sage">{desc}</p>
                </div>
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream text-mint-dark">
                  <Icon size={22} />
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <TechnicalSection />
      <PartnerStrip />
      {/* <LiveSessions /> */}
      {/* <CommunitySection /> */}
      <TestimonialsSection />
      <FaqSection />
      {/* <CtaBanner /> */}
    </>
  );
}
