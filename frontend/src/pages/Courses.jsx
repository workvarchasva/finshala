import PageHeader from "@/components/shared/PageHeader";
import CoursesContainer from "@/components/sections/CourseContainer";
import FaqSection from "@/components/sections/FaqSection";

export default function Courses() {
  return (
    <>
      <PageHeader
        title={
          <>
            Finance <span className="text-mint">programs</span>
          </>
        }
        subtitle="Explore focused learning paths in derivatives, risk, investment analysis, equity research, corporate finance, and financial data."
      />
      <CoursesContainer />
      <FaqSection />
      {/* <CtaBanner /> */}
    </>
  );
}
