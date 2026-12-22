import SectionHeading from "@/components/shared/SectionHeading";
import CourseCard from "@/components/shared/CourseCard";
import { COURSES } from "@/data/content";

export default function CoursesContainer() {
  return (
    <section
      id="courses"
      className="scroll-mt-24 px-3 py-8 sm:px-5"
      data-testid="courses-container"
    >
      <div className="noise relative mx-auto max-w-none overflow-hidden rounded-[32px] bg-gradient-to-b from-forest to-[#07201F] p-7 text-white sm:rounded-[40px] sm:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[36rem] -translate-x-1/2 rounded-full bg-mint/10 blur-[100px]"
          aria-hidden="true"
        />
        <SectionHeading
          dark
          title={
            <>
              Explore our <span className="text-mint">finance programs</span>
            </>
          }
          subtitle="Build practical skills across derivatives, risk, investment analysis, equity research, corporate finance, and financial data."
        />
        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-5">
          {COURSES.map((c, i) => (
            <CourseCard key={c.id} course={c} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
