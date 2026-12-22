import { motion } from "framer-motion";
import { HeroLine } from "@/components/shared/Reveal";
import { MintBtn, DarkBtn, ArrowLink } from "@/components/shared/Buttons";
import { CommunityMock, VideoMock, ChatMock } from "@/components/shared/Graphics";
import SectionHeading from "@/components/shared/SectionHeading";
import FeatureCard from "@/components/shared/FeatureCard";
import ArticleCard from "@/components/shared/ArticleCard";
import StatsRow from "@/components/shared/StatsRow";
import PartnerStrip from "@/components/sections/PartnerStrip";
import TechnicalSection from "@/components/sections/TechnicalSection";
// import CommunitySection from "@/components/sections/CommunitySection";
import CoursesContainer from "@/components/sections/CourseContainer";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FaqSection from "@/components/sections/FaqSection";
import FreeCounsellingSection from "@/components/sections/FreeCounsellingSection";
import ArticleSkeleton from "@/components/shared/ArticleSkeleton";
import useArticles from "@/hooks/useArticles";
import { CATEGORIES, IMAGES } from "../data/content";

function Hero() {
  const scrollToSection = (sectionId) => (event) => {
    event.preventDefault();
    const section = document.getElementById(sectionId);
    if (!section) return;

    if (window.__lenis) {
      window.__lenis.scrollTo(section, { duration: 1.1 });
    } else {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="noise relative isolate min-h-[700px] overflow-hidden rounded-b-[32px] bg-forest text-white sm:min-h-[740px] sm:rounded-b-[44px]">
      <img
        src={IMAGES.hero}
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover object-[center_45%] opacity-50"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-forest/95 via-forest/80 to-forest/55"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-forest/80 via-transparent to-forest/25"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[700px] max-w-none items-center px-4 pb-16 pt-32 sm:min-h-[740px] sm:px-6 lg:px-8 lg:pb-20 lg:pt-40">
        <div className="mx-auto w-full max-w-7xl text-center">
          <h1
            data-testid="hero-headline"
            className="mx-auto mt-6 max-w-7xl text-[clamp(1.125rem,6vw,5rem)] font-black leading-[1.06] tracking-tight"
          >
            <HeroLine delay={0.15} className="whitespace-nowrap">
              Master <span className="text-mint">Financial Risk.</span>
            </HeroLine>
            <HeroLine delay={0.27} className="whitespace-nowrap">
              Build Your <span className="text-mint">Corporate Future.</span>
            </HeroLine>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-foam sm:text-xl lg:text-2xl"
          >
            Learn financial risk management, corporate finance and valuation — and develop the
            skills to build a career in global finance.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.78, duration: 0.6 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3"
          >
            <MintBtn
              href="#free-counselling"
              onClick={scrollToSection("free-counselling")}
              testid="hero-cta-free-counselling"
            >
              Book Free Counselling
            </MintBtn>
            <DarkBtn
              href="#courses"
              onClick={scrollToSection("courses")}
              testid="hero-cta-explore-courses"
            >
              Explore Our Courses
            </DarkBtn>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <div className="flex -space-x-3">
              {IMAGES.avatars.map((a, i) => (
                <img
                  key={i}
                  src={a}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-forest"
                />
              ))}
            </div>
            <div>
              <div className="flex items-center justify-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg key={i} viewBox="0 0 20 20" className="h-3.5 w-3.5 fill-mint">
                    <path d="M10 1l2.7 5.6 6.3.9-4.5 4.4 1 6.1L10 15l-5.5 3 1-6.1L1 7.5l6.3-.9z" />
                  </svg>
                ))}
              </div>
              <p className="mt-1 text-xs font-semibold text-foam">
                Trusted by 25,000+ learners worldwide
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Categories() {
  return (
    <section className="bg-white py-16 sm:py-20" data-testid="category-grid">
      <div className="mx-auto max-w-none px-4 sm:px-6 lg:px-8">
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
            <motion.a
              key={title}
              href="#"
              onClick={(e) => e.preventDefault()}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (i % 3) * 0.08 }}
              className="group flex items-start justify-between gap-4 rounded-2xl border border-forest/10 bg-white p-6 text-left shadow-[0_2px_14px_rgba(13,58,87,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-mint/50 hover:shadow-[0_16px_40px_rgba(13,58,87,0.1)]"
            >
              <div>
                <h3 className="text-base font-extrabold tracking-tight text-ink sm:text-lg">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sage">{desc}</p>
              </div>
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cream text-mint-dark transition-colors duration-300 group-hover:bg-forest group-hover:text-mint">
                <Icon size={22} />
              </span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinanceBand() {
  return (
    <section
      className="mx-auto max-w-none px-4 pb-4 sm:px-6 lg:px-8"
      data-testid="finance-image-band"
    >
      <div className="grid gap-5 lg:grid-cols-3">
        <div className="group relative overflow-hidden rounded-[28px] lg:col-span-2">
          <img
            src={IMAGES.teamMeeting}
            alt="Finance professionals collaborating in a modern office"
            loading="lazy"
            className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Case-based learning, <span className="text-mint">every single week</span>
            </p>
            <p className="mt-1 max-w-md text-sm text-foam">
              Solve real corporate finance and risk problems alongside peers and mentors.
            </p>
          </div>
        </div>
        <div className="group relative overflow-hidden rounded-[28px]">
          <img
            src={IMAGES.docs}
            alt="Financial analysis with reports and a calculator"
            loading="lazy"
            className="h-72 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/25 to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <p className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Practice-first <span className="text-mint">curriculum</span>
            </p>
            <p className="mt-1 text-sm text-foam">Workbooks, mock tests and Excel labs included.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section className="px-3 py-8 sm:px-5">
      <div className="mx-auto max-w-none rounded-[32px] bg-cream p-7 sm:rounded-[40px] sm:p-12 lg:p-16">
        <SectionHeading
          title="Benefits of Joining Our Course"
          subtitle="Structured lessons, a huge video library and a community that keeps you consistent."
        />
        <div className="mt-12">
          <StatsRow />
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          <FeatureCard
            title="Discuss Models in Our Community"
            desc="Post your DCF and risk models, get annotations from mentors and validate your assumptions before you present them."
          >
            <CommunityMock />
          </FeatureCard>
          <FeatureCard
            title="Educational Videos Library"
            desc="From first-principles finance to advanced FRM topics — stream bite-sized lessons on any device."
          >
            <VideoMock />
          </FeatureCard>
          <FeatureCard
            title="Guidance When You Need It"
            desc="Never stuck again. Mentors answer your questions and review your mock tests inside the community."
          >
            <ChatMock />
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}

function Articles() {
  const { articles, loading } = useArticles(3);
  return (
    <section className="bg-white py-16 sm:py-24" data-testid="articles-section">
      <div className="mx-auto max-w-none px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Our Latest <span className="text-mint-dark">Articles</span>
            </>
          }
          subtitle="Fresh finance education from the Finshaala desk."
        />
        <div className="mt-6 flex justify-end">
          <ArrowLink to="/blog" dark>
            View All Articles
          </ArrowLink>
        </div>
        {loading ? (
          <div className="mt-10">
            <ArticleSkeleton />
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {articles.slice(0, 3).map((a, i) => (
              <ArticleCard key={a.id} article={a} index={i} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <PartnerStrip />
      <TechnicalSection />
      {/* <CommunitySection /> */}
      <Categories />
      <FinanceBand />
      <Benefits />
      <CoursesContainer />
      <TestimonialsSection />
      <Articles />
      <FaqSection />
      <FreeCounsellingSection />
      {/* <CtaBanner /> */}
    </>
  );
}
