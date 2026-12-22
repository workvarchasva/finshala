import SectionHeading from "@/components/shared/SectionHeading";
import FaqAccordion from "./FaqAccordion";
import { DarkBtn } from "@/components/shared/Buttons";
import { FAQS } from "@/data/content";

export default function FaqSection() {
  return (
    <section className="px-3 py-8 sm:px-5" data-testid="faq-section">
      <div className="mx-auto max-w-none rounded-[32px] bg-cream p-7 sm:rounded-[40px] sm:p-12 lg:p-16">
        <SectionHeading
          title="Frequently Asked Questions"
          subtitle="Everything you need to know about starting your journey with Finshaala."
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqAccordion items={FAQS} />
          <DarkBtn
            to="/contact"
            testid="explore-all-faqs"
            className="mt-6 w-full justify-center"
            icon
          >
            Explore All FAQs
          </DarkBtn>
        </div>
      </div>
    </section>
  );
}
