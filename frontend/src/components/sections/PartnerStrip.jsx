import MarqueeModule from "react-fast-marquee";
import { PARTNERS } from "@/data/content";

const Marquee = MarqueeModule.default ?? MarqueeModule;

export default function PartnerStrip() {
  return (
    <section data-testid="partner-logo-strip" className="py-12 sm:py-16">
      <p className="mb-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-sage">
        Collaborate with 500+ education &amp; platform partners
      </p>
      <Marquee speed={38} gradient gradientColor="#ECFAF1" gradientWidth={120} loop={0}>
        {PARTNERS.map(({ name, Icon }) => (
          <div
            key={name}
            className="mx-8 flex items-center gap-2.5 text-forest/45 transition hover:text-forest"
          >
            <Icon size={22} strokeWidth={2.2} />
            <span className="text-xl font-extrabold tracking-tight">{name}</span>
          </div>
        ))}
      </Marquee>
    </section>
  );
}
