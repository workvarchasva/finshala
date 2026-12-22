import { Check } from "lucide-react";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { MintBtn } from "@/components/shared/Buttons";
import { IMAGES } from "@/data/content";

const BULLETS = [
  "Live doubt sessions before every exam window",
  "Direct mentor feedback on your practice models",
  "Career coaching — from CV to final interview",
];

export default function CommunitySection() {
  return (
    <section data-testid="community-section" className="bg-white py-16 sm:py-24">
      <div className="mx-auto grid max-w-none items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <Reveal className="relative">
          <div className="relative pb-14 pr-8 sm:pr-16">
            <img
              src={IMAGES.classroom}
              alt="Live finance class in session"
              loading="lazy"
              className="w-full rounded-3xl object-cover shadow-[0_20px_50px_rgba(13,58,87,0.18)]"
            />
            <img
              src={IMAGES.videoCall}
              alt="Live video class with students"
              loading="lazy"
              className="absolute -bottom-0 right-0 w-[58%] rounded-2xl border-4 border-white object-cover shadow-[0_25px_60px_rgba(13,58,87,0.28)]"
            />
            <span className="absolute -top-4 left-6 flex items-center gap-2 rounded-full bg-forest px-4 py-2 text-[11px] font-extrabold text-mint shadow-lg">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-mint" />
              Daily live classes &amp; Q&amp;A
            </span>
          </div>
        </Reveal>
        <div>
          <SectionHeading
            align="left"
            title={
              <>
                A Finance Community{" "}
                <span className="text-mint-dark">Dedicated to Your Success!</span>
              </>
            }
          />
          <Reveal delay={0.1}>
            <p className="mt-5 text-sm leading-relaxed text-sage sm:text-base">
              Studying finance alone is hard. At Finshaala you learn beside thousands of FRM
              candidates and finance professionals — comparing notes, solving case studies and
              keeping each other accountable.
            </p>
            <ul className="mt-6 space-y-3.5">
              {BULLETS.map((b) => (
                <li
                  key={b}
                  className="flex items-start gap-3 text-sm font-semibold text-ink sm:text-base"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-mint/20 text-mint-dark">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {b}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <MintBtn to="/membership">Explore Membership</MintBtn>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
