import { Check, Mail, Phone } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import SectionHeading from "@/components/shared/SectionHeading";
import Reveal from "@/components/shared/Reveal";
import { IMAGES, SITE } from "../data/content";

const EXPERTISE = [
  "Fundamental and technical analysis",
  "Risk management",
  "Corporate valuation",
  "Financial modeling",
  "Market research",
  "Business development",
];

const PRINCIPLES = [
  {
    title: "Build strong foundations",
    description: "Develop conceptual clarity before moving into advanced tools and applications.",
  },
  {
    title: "Connect learning to markets",
    description: "Explore how finance concepts relate to real market behavior and decisions.",
  },
  {
    title: "Prepare for meaningful work",
    description: "Strengthen the analytical skills used across risk and investment roles.",
  },
];

const TEAM_ROLES = [
  { role: "Finance Faculty", focus: "Risk management and investment analysis" },
  { role: "Industry Trainer", focus: "Market insights and applied learning" },
  { role: "Program Mentor", focus: "Structured support for learners" },
  { role: "Learning Support", focus: "Helping learners stay on track" },
];

export default function About() {
  const phoneHref = SITE.phone.replace(/\s/g, "");

  return (
    <>
      <PageHeader
        title={
          <>
            About <span className="text-mint">Finshaala</span>
          </>
        }
        subtitle="Industry-focused education across risk, investing, derivatives, and financial analysis."
      />

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
          <div>
            <SectionHeading
              align="left"
              badge="About Our Company"
              title={
                <>
                  Practical learning for <span className="text-mint-dark">finance careers</span>
                </>
              }
              subtitle="Finshaala brings financial concepts and practical market context together."
            />
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-sage sm:text-base">
              <p>
                Finshaala offers industry-focused programs in FRM, CFA, advanced derivatives,
                trading and analytics, and related areas of risk management and investment banking.
                Our training combines conceptual foundations with practical market insights to help
                learners build the clarity and skills needed for competitive finance roles.
              </p>
              <p>
                Programs are shaped around widely used global curricula and current industry
                expectations. Our aim is to give learners a structured way to develop expertise for
                work across financial markets.
              </p>
              <p>
                Finshaala reports having trained more than 15,000 finance professionals, with
                program pass rates of 90% or higher. This reflects the institute&apos;s stated focus
                on quality teaching, structured preparation, and learner support.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-forest/10 bg-cream p-5">
                <p className="text-3xl font-black tracking-tight text-forest">15,000+</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-sage">
                  Finance professionals trained
                </p>
              </div>
              <div className="rounded-2xl border border-forest/10 bg-cream p-5">
                <p className="text-3xl font-black tracking-tight text-forest">90%+</p>
                <p className="mt-1 text-xs font-bold uppercase tracking-wide text-sage">
                  Reported program pass rate
                </p>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-sage">
              Figures are reported by Finshaala; exam outcomes vary by program and candidate.
            </p>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-[28px] border border-forest/10 shadow-[0_20px_55px_rgba(13,58,87,0.16)]">
              <img
                src={IMAGES.teamMeeting}
                alt="Finance professionals collaborating around a table"
                loading="lazy"
                className="h-72 w-full object-cover sm:h-[420px]"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-forest/95 via-forest/55 to-transparent px-6 pb-6 pt-20 text-white sm:px-8 sm:pb-8">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint">
                  Our approach
                </p>
                <p className="mt-2 max-w-md text-xl font-extrabold leading-snug sm:text-2xl">
                  Strong concepts. Practical perspective. Clear direction.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="px-3 pb-16 sm:px-5 sm:pb-20">
        <div className="noise relative mx-auto max-w-7xl overflow-hidden rounded-[32px] bg-gradient-to-br from-forest via-[#0B2B40] to-[#071D31] p-7 text-white sm:rounded-[40px] sm:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-mint/10 blur-[90px]" />
          <div className="relative">
            <SectionHeading
              dark
              align="left"
              badge="Our Mission"
              title={
                <>
                  Equip learners to grow in <span className="text-mint">global finance</span>
                </>
              }
              subtitle="Our mission is to help every learner develop the knowledge and practical skills to progress in financial markets."
            />
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {PRINCIPLES.map((principle) => (
                <div
                  key={principle.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-5"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-mint/15 text-mint">
                    <Check size={17} strokeWidth={3} />
                  </span>
                  <h3 className="mt-4 text-base font-extrabold text-white">{principle.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foam">{principle.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <SectionHeading
          badge="Academic Direction"
          title={
            <>
              Learning shaped by <span className="text-mint-dark">industry experience</span>
            </>
          }
          subtitle="Academic leadership that connects finance fundamentals with professional practice."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div className="noise overflow-hidden rounded-[28px] bg-forest text-white">
            <div className="relative h-64 sm:h-72">
              <img
                src={IMAGES.alokPortraitPlaceholder}
                alt="Temporary stock portrait placeholder for Mr. Alok Sharma"
                loading="lazy"
                className="h-full w-full object-cover object-[center_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest via-forest/20 to-transparent" />
              <span className="absolute right-4 top-4 rounded-full border border-white/20 bg-forest/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wider text-white backdrop-blur">
                Temporary photo
              </span>
              <div className="absolute inset-x-0 bottom-0 px-7 pb-5 sm:px-9">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint">
                  Director of Finshaala
                </p>
                <h2 className="mt-1 text-2xl font-black tracking-tight sm:text-3xl">
                  Mr. Alok Sharma
                </h2>
              </div>
            </div>
            <div className="p-7 pt-5 sm:p-9 sm:pt-5">
              <p className="text-sm font-bold leading-relaxed text-foam">
                MBA, Finance
                <br />
                Dual specialization in Investment Analysis and Portfolio Management
              </p>
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="text-3xl font-black text-mint">24+ years</p>
                <p className="mt-1 text-xs font-semibold text-foam">Across industry and academia</p>
              </div>
            </div>
          </div>

          <div className="rounded-[28px] border border-forest/10 bg-white p-7 shadow-[0_10px_35px_rgba(13,58,87,0.07)] sm:p-9">
            <p className="text-sm leading-relaxed text-sage sm:text-base">
              Mr. Alok Sharma is a finance educator and corporate trainer with more than 24 years of
              experience across industry and academia. He has trained executives at Indian Oil
              Corporation and contributed to organizations including World Star Finance (London),
              IIFM, Religare, and Multiplex Capital Ltd.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sage sm:text-base">
              His work spans fundamental and technical analysis, risk management, corporate
              valuation, financial modeling, market research, and business development. His market
              experience covers equity, commodity, and forex markets.
            </p>

            <div className="mt-7">
              <h3 className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
                Areas of expertise
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {EXPERTISE.map((area) => (
                  <span
                    key={area}
                    className="rounded-full border border-forest/10 bg-cream px-3 py-1.5 text-xs font-bold text-ink"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-forest/10 pt-5 text-sm leading-relaxed text-sage">
              Under his academic direction, Finshaala offers FRM and CFA preparation alongside
              specialized programs in advanced derivatives and Learn &amp; Earn equity analysis.
            </p>

            <div className="mt-6 flex flex-col gap-3 border-t border-forest/10 pt-5 sm:flex-row">
              <a
                href={`mailto:${SITE.email}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-mint-dark"
              >
                <Mail size={16} className="text-mint-dark" />
                {SITE.email}
              </a>
              <a
                href={`tel:${phoneHref}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-forest transition hover:text-mint-dark sm:ml-auto"
              >
                <Phone size={16} className="text-mint-dark" />
                {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
        <SectionHeading
          badge="Meet Our Team"
          title={
            <>
              The people behind your <span className="text-mint-dark">learning journey</span>
            </>
          }
          subtitle="Meet the faculty, trainers, and learner-support team at Finshaala."
        />
        <p className="mx-auto mt-4 max-w-2xl text-center text-xs leading-relaxed text-sage">
          Team photos and profile details are placeholders for now and can be updated with approved
          images and information.
        </p>

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_ROLES.map(({ role, focus }, index) => (
            <Reveal key={role} delay={index * 0.06}>
              <article className="h-full overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_8px_24px_rgba(13,58,87,0.07)]">
                <div className="relative aspect-[4/3] overflow-hidden bg-cream">
                  <img
                    src={IMAGES.teamPortraitPlaceholders[index]}
                    alt={`Temporary portrait placeholder for ${role}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-forest/80 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wider text-white backdrop-blur">
                    Photo placeholder
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-extrabold text-ink">{role}</h3>
                  <p className="mt-1 text-xs font-semibold text-mint-dark">{focus}</p>
                  <p className="mt-3 border-t border-forest/10 pt-3 text-xs leading-relaxed text-sage">
                    Team profile coming soon.
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
