import { IMAGES } from "@/data/content";
import Reveal from "@/components/shared/Reveal";
import { MintBtn } from "@/components/shared/Buttons";

export default function CtaBanner() {
  return (
    <section className="px-3 py-8 sm:px-5">
      <div
        data-testid="challenge-cta-banner"
        className="noise relative mx-auto max-w-none overflow-hidden rounded-[32px] bg-gradient-to-r from-forest via-[#08201F] to-pine sm:rounded-[40px]"
      >
        <div className="grid items-center gap-8 p-7 sm:p-12 lg:grid-cols-2 lg:gap-4 lg:p-16">
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-mint">
              Limited Monthly Cohort
            </span>
            <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-white sm:text-4xl lg:text-[44px]">
              Apply to Join Our <span className="text-mint">FRM Prep Challenge</span>
            </h2>
            <div className="mt-6 flex items-center gap-3">
              <div className="flex -space-x-3">
                {IMAGES.avatars.map((a, i) => (
                  <img
                    key={i}
                    src={a}
                    alt="Member"
                    loading="lazy"
                    className="h-9 w-9 rounded-full object-cover ring-2 ring-forest"
                  />
                ))}
              </div>
              <p className="text-xs font-semibold text-foam sm:text-sm">
                Join 25,000+ learners inside
              </p>
            </div>
            <div className="mt-8">
              <MintBtn to="/membership" testid="challenge-apply-btn">
                Explore Membership
              </MintBtn>
            </div>
          </div>
          <div className="relative z-10">
            <Reveal delay={0.15}>
              <div className="relative overflow-hidden rounded-3xl border border-mint/25 shadow-[0_25px_60px_rgba(0,0,0,0.45)]">
                <img
                  src={IMAGES.challenge}
                  alt="Trading desk with live stock charts"
                  loading="lazy"
                  className="h-64 w-full object-cover sm:h-72 lg:h-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-forest/85 px-4 py-2 backdrop-blur">
                  <span className="h-2 w-2 animate-pulse-dot rounded-full bg-mint" />
                  <span className="text-[11px] font-bold text-white">
                    Next cohort starts the first Monday of every month
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-mint/15 blur-[90px]"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
