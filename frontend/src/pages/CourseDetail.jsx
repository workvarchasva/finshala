import { Link, useParams } from "react-router-dom";
import { BookOpen, Check, Users } from "lucide-react";
import CourseCard from "@/components/shared/CourseCard";
import Reveal from "@/components/shared/Reveal";
import { MintBtn } from "@/components/shared/Buttons";
import { COURSES } from "@/data/content";
import FreeCounsellingSection from "@/components/sections/FreeCounsellingSection";

export default function CourseDetail() {
  const { id } = useParams();
  const course = COURSES.find((item) => item.id === id || item.aliases?.includes(id));

  if (!course) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-forest px-6 pt-20 text-center">
        <p className="text-2xl font-extrabold text-white">Course not found</p>
        <Link to="/courses" className="rounded-full bg-mint px-6 py-3 font-extrabold text-forest">
          Browse all courses
        </Link>
      </div>
    );
  }

  const related = COURSES.filter((item) => item.id !== course.id).slice(0, 3);
  const requestCallback = () => {
    const form = document.getElementById("free-callback-form");
    if (!form) return;

    form.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="noise relative overflow-hidden rounded-b-[36px] bg-gradient-to-br from-forest via-[#0B2B40] to-[#071D31] px-4 pb-14 pt-32 text-white sm:rounded-b-[44px] sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -right-20 top-24 h-72 w-72 rounded-full bg-mint/10 blur-[100px]" />
        <div className="relative mx-auto max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-bold text-white/55"
          >
            <Link to="/" className="transition hover:text-mint">
              Home
            </Link>
            <span aria-hidden="true" className="text-mint">
              /
            </span>
            <Link to="/courses" className="transition hover:text-mint">
              Courses
            </Link>
            <span aria-hidden="true" className="text-mint">
              /
            </span>
            <span className="text-mint">{course.navTitle}</span>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div>
              <span className="inline-flex rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-mint">
                {course.category}
              </span>
              <h1 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {course.title}
              </h1>
              <p className="mt-3 text-lg font-bold text-mint sm:text-xl">{course.subtitle}</p>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-foam sm:text-base">
                {course.desc}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white/85">
                  {course.level}
                </span>
                {course.duration && (
                  <span className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-bold text-white/85">
                    {course.duration}
                  </span>
                )}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-white/5 shadow-[0_24px_70px_rgba(0,0,0,0.28)]">
              <img
                src={course.image}
                alt={course.imageAlt}
                fetchPriority="high"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071D31]/65 via-transparent to-transparent" />
              <p className="absolute bottom-5 left-5 right-5 text-sm font-bold text-white sm:text-base">
                {course.subtitle}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-16 lg:grid-cols-[minmax(0,1fr)_340px] lg:px-8">
        <div className="space-y-14">
          <section aria-labelledby="course-outcomes-heading">
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
                Your learning outcomes
              </p>
              <h2
                id="course-outcomes-heading"
                className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl"
              >
                What you&apos;ll be able to do
              </h2>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {course.whatYouLearn.map((outcome) => (
                <div
                  key={outcome}
                  className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-white p-4 shadow-[0_8px_24px_rgba(13,58,87,0.04)]"
                >
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mint/15 text-mint-dark">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  <p className="text-sm font-semibold leading-relaxed text-ink">{outcome}</p>
                </div>
              ))}
            </div>
          </section>

          {course.highlights?.length > 0 && (
            <section aria-labelledby="course-highlights-heading">
              <div className="mb-6">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
                  Learning support
                </p>
                <h2
                  id="course-highlights-heading"
                  className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl"
                >
                  Support throughout your preparation
                </h2>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                {course.highlights.map((highlight) => (
                  <div
                    key={highlight}
                    className="flex items-start gap-3 rounded-2xl bg-cream p-4 text-sm font-semibold leading-relaxed text-ink"
                  >
                    <Check size={17} className="mt-0.5 shrink-0 text-mint-dark" />
                    {highlight}
                  </div>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="course-curriculum-heading">
            <div className="mb-6">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
                Course outline
              </p>
              <h2
                id="course-curriculum-heading"
                className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl"
              >
                Curriculum at a glance
              </h2>
            </div>
            <div className="space-y-4">
              {course.modules.map((module, index) => (
                <Reveal key={module.name} delay={index * 0.04}>
                  <article className="overflow-hidden rounded-2xl border border-forest/10 bg-white shadow-[0_8px_24px_rgba(13,58,87,0.04)]">
                    <div className="flex items-start gap-4 bg-forest px-5 py-4 sm:px-6">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-mint/15 text-xs font-black text-mint">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="pt-1 text-sm font-extrabold leading-relaxed text-white sm:text-base">
                        {module.name}
                      </h3>
                    </div>
                    <ul className="grid gap-x-6 gap-y-3 p-5 sm:grid-cols-2 sm:p-6">
                      {module.items.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-sm text-sage">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint-dark" />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          <section aria-labelledby="course-audience-heading">
            <div className="rounded-3xl bg-cream p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest text-mint">
                  <Users size={20} />
                </span>
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
                    Is this for you?
                  </p>
                  <h2
                    id="course-audience-heading"
                    className="mt-1 text-xl font-black tracking-tight text-ink"
                  >
                    Who this program suits
                  </h2>
                </div>
              </div>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {course.audience.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                  >
                    <Check size={16} className="mt-0.5 shrink-0 text-mint-dark" />
                    {item}
                  </li>
                ))}
              </ul>
              {course.note && (
                <p className="mt-6 border-t border-forest/10 pt-4 text-xs leading-relaxed text-sage">
                  {course.note}
                </p>
              )}
            </div>
          </section>
        </div>

        <aside className="order-first lg:sticky lg:top-28 lg:order-last lg:self-start">
          <div className="rounded-[26px] border border-forest/10 bg-white p-6 shadow-[0_14px_45px_rgba(13,58,87,0.1)] sm:p-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-mint/15 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.14em] text-mint-dark">
              <BookOpen size={13} />
              Program snapshot
            </span>
            <h2 className="mt-4 text-xl font-black leading-snug text-ink">{course.navTitle}</h2>
            <p className="mt-2 text-sm leading-relaxed text-sage">{course.subtitle}</p>
            <ul className="mt-5 space-y-3 border-t border-forest/10 pt-5">
              {course.facts.map((fact) => (
                <li key={fact} className="flex items-start gap-2.5 text-sm font-semibold text-ink">
                  <Check size={16} className="mt-0.5 shrink-0 text-mint-dark" />
                  <span className="leading-relaxed">{fact}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <MintBtn
                type="button"
                className="w-full justify-center"
                onClick={requestCallback}
                testid="course-enquiry-btn"
              >
                Enquire now
              </MintBtn>
              <p className="mt-3 text-center text-[11px] leading-relaxed text-sage">
                Request a free callback to discuss this course.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-mint-dark">
              Continue learning
            </p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-ink sm:text-3xl">
              Explore related programs
            </h2>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {related.map((item, index) => (
              <CourseCard key={item.id} course={item} index={index} />
            ))}
          </div>
        </div>
      </section>
      <FreeCounsellingSection key={course.id} initialCourse={course.title} />
      {/* <CtaBanner /> */}
    </>
  );
}
