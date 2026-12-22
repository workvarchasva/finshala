import SectionHeading from "@/components/shared/SectionHeading";
import TestimonialCard from "@/components/shared/TestimonialCard";
import VideoTestimonials from "@/components/sections/VideoTestimonials";
import useTestimonials from "@/hooks/useTestimonials";

export default function TestimonialsSection() {
  const { testimonials, loading } = useTestimonials();
  return (
    <section className="px-3 py-8 sm:px-5" data-testid="testimonials-section">
      <div className="noise relative mx-auto max-w-none overflow-hidden rounded-[32px] bg-forest p-7 text-white sm:rounded-[40px] sm:p-12 lg:p-16">
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 h-72 w-72 rounded-full bg-mint/10 blur-[90px]"
          aria-hidden="true"
        />
        <SectionHeading
          dark
          title={
            <>
              What Our Learners <span className="text-mint">Are Saying</span>
            </>
          }
          subtitle="Real stories from learners across our FRM, CFA and corporate finance programmes."
        />
        <div className="relative mt-12 grid gap-5 md:grid-cols-3">
          {loading
            ? Array.from({ length: 3 }, (_, i) => (
                <div key={i} className="h-56 animate-pulse rounded-2xl bg-white/10" role="status">
                  <span className="sr-only">Loading testimonials</span>
                </div>
              ))
            : testimonials.map((t, i) => (
                <TestimonialCard key={`${t.name}-${i}`} t={t} index={i} />
              ))}
        </div>
        <VideoTestimonials />
      </div>
    </section>
  );
}
