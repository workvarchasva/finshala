import { useState } from "react";
import { Check, Sparkles } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import StatsRow from "@/components/shared/StatsRow";
import FaqSection from "@/components/sections/FaqSection";
import CtaBanner from "@/components/sections/CtaBanner";
import { MintBtn, DarkBtn } from "@/components/shared/Buttons";
import { PLANS } from "../data/content";

function Plans() {
  const [joined, setJoined] = useState(null);
  return (
    <section
      className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
      data-testid="membership-plans"
    >
      <SectionHeading
        badge="Membership"
        title={
          <>
            Pick Your <span className="text-mint-dark">Membership</span>
          </>
        }
        subtitle="Sample pricing shown — every plan includes the Finshaala community."
      />
      <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
        {PLANS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08} className="h-full">
            <div
              className={`relative flex h-full flex-col rounded-[24px] p-8 transition-all duration-300 hover:-translate-y-1.5 ${
                p.featured
                  ? "noise overflow-hidden bg-forest text-white shadow-[0_25px_60px_rgba(10,43,42,0.35)] ring-2 ring-mint"
                  : "border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)]"
              }`}
            >
              {p.featured && (
                <span className="absolute right-6 top-6 flex items-center gap-1 rounded-full bg-mint px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-forest">
                  <Sparkles size={11} /> Most Popular
                </span>
              )}
              <h3 className={`text-lg font-extrabold ${p.featured ? "text-mint" : "text-ink"}`}>
                {p.name}
              </h3>
              <p className={`mt-1 text-xs font-semibold ${p.featured ? "text-foam" : "text-sage"}`}>
                {p.tagline}
              </p>
              <p className="mt-6 flex items-baseline gap-1">
                <span
                  className={`text-5xl font-black tracking-tight ${p.featured ? "text-white" : "text-ink"}`}
                >
                  {p.price}
                </span>
                <span className={`text-sm font-bold ${p.featured ? "text-foam" : "text-sage"}`}>
                  {p.period}
                </span>
              </p>
              <ul className="mt-7 flex-1 space-y-3">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className={`flex items-start gap-2.5 text-sm font-semibold ${p.featured ? "text-white/85" : "text-ink"}`}
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint-dark">
                      <Check size={11} strokeWidth={3} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-8">
                {joined === p.name ? (
                  <p className="flex items-center justify-center gap-2 rounded-full bg-mint/15 px-6 py-3 text-sm font-extrabold text-mint-dark">
                    <Check size={16} /> Application started — check your inbox
                  </p>
                ) : p.featured ? (
                  <MintBtn
                    className="w-full justify-center"
                    onClick={() => setJoined(p.name)}
                    testid={`membership-cta-${p.name.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {p.cta}
                  </MintBtn>
                ) : (
                  <DarkBtn
                    className="w-full justify-center"
                    onClick={() => setJoined(p.name)}
                    testid={`membership-cta-${p.name.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {p.cta}
                  </DarkBtn>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-sage">
        Demo interface — no payment is processed. Pricing and plans are placeholders.
      </p>
    </section>
  );
}

export default function Membership() {
  return (
    <>
      <PageHeader
        title={
          <>
            Join the <span className="text-mint">community</span>
          </>
        }
        subtitle="One membership: every course, every live session and a community of traders on the same path."
      />
      <Plans />
      <section className="px-3 py-8 sm:px-5">
        <div className="mx-auto max-w-none rounded-[32px] bg-cream p-7 sm:rounded-[40px] sm:p-12 lg:p-16">
          <SectionHeading
            badge="Included"
            title="What Members Get"
            subtitle="Numbers from the institute (sample figures)."
          />
          <div className="mt-12">
            <StatsRow />
          </div>
        </div>
      </section>
      <FaqSection />
      <CtaBanner />
    </>
  );
}
