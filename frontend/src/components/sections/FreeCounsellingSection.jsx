import { useState } from "react";
import { ArrowRight, Check, ShieldCheck } from "lucide-react";
import { publicApi } from "@/api/client";
import { COURSES } from "@/data/content";

const INITIAL_FORM = {
  name: "",
  phone: "",
  email: "",
  qualification: "",
  course: "",
  city: "",
};

const QUALIFICATIONS = ["Undergraduate", "Graduate", "Working professional", "Other"];

const FIELD_CLASS =
  "w-full rounded-xl border border-white/10 bg-[#0A1B2B] px-4 py-3 text-sm text-white placeholder:text-foam/60 outline-none transition focus:border-mint/60 focus:ring-2 focus:ring-mint/20";

function FieldLabel({ htmlFor, children }) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 block text-xs font-bold tracking-wide text-foam">
      {children}
    </label>
  );
}

export default function FreeCounsellingSection({ initialCourse = "" }) {
  const [form, setForm] = useState(() => ({ ...INITIAL_FORM, course: initialCourse }));
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await publicApi.submitEnquiry(form);
      setSubmitted(true);
    } catch (requestError) {
      const detail = requestError.details?.[0]?.message;
      setError(detail ? `${requestError.message} ${detail}` : requestError.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="free-counselling"
      className="scroll-mt-24 px-3 py-8 sm:px-5"
      data-testid="free-counselling-section"
    >
      <div className="noise relative mx-auto max-w-none overflow-hidden rounded-[32px] bg-gradient-to-br from-forest via-[#0B2B40] to-[#071D31] text-white shadow-[0_24px_70px_rgba(13,58,87,0.18)] sm:rounded-[40px]">
        <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-mint/10 blur-[90px]" />
        <div className="relative z-10 grid lg:grid-cols-2">
          <div className="p-6 sm:p-9 lg:p-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-mint/30 bg-mint/10 px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-[0.16em] text-mint">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" />
              Free one-on-one career session
            </span>
            <h2 className="mt-5 max-w-lg text-3xl font-black leading-tight tracking-tight sm:text-4xl">
              Talk to our <span className="text-mint">dedicated course counsellor</span>
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-foam sm:text-base">
              Get a personal course recommendation and a clear roadmap for your finance career. No
              pressure, no obligation.
            </p>
            <div className="relative mt-7 overflow-hidden rounded-2xl border border-white/10 shadow-[0_18px_48px_rgba(0,0,0,0.35)]">
              <img
                src="/images/free-counselling-session.jpg"
                alt="A counsellor speaking with a prospective student"
                loading="lazy"
                className="h-56 w-full object-cover sm:h-72"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071D31]/95 to-transparent px-4 pb-4 pt-12">
                <p className="text-xs font-semibold text-white sm:text-sm">
                  Personal guidance for your next step in finance
                </p>
              </div>
            </div>
          </div>

          <div
            id="free-callback-form"
            className="scroll-mt-24 border-t border-white/10 bg-[#061827]/55 p-6 sm:p-9 lg:border-l lg:border-t-0 lg:p-12"
          >
            {submitted ? (
              <div
                className="flex h-full min-h-[420px] flex-col items-center justify-center text-center"
                role="status"
                data-testid="free-counselling-success"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mint/15 text-mint">
                  <Check size={26} strokeWidth={3} />
                </span>
                <h3 className="mt-5 text-2xl font-extrabold text-white">Thanks, {form.name}!</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-foam">
                  Your details have been received. Our counsellor will contact you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ ...INITIAL_FORM, course: initialCourse });
                  }}
                  className="mt-6 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-white transition hover:border-mint/50 hover:text-mint"
                >
                  Back to form
                </button>
              </div>
            ) : (
              <>
                <div className="text-center">
                  <h3 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                    Request your free callback
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-foam">
                    Share a few details so we can guide you to the right course.
                  </p>
                </div>

                <form
                  onSubmit={submit}
                  className="mt-6 space-y-4"
                  data-testid="free-counselling-form"
                >
                  <div>
                    <FieldLabel htmlFor="counselling-name">Full Name *</FieldLabel>
                    <input
                      id="counselling-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your full name"
                      value={form.name}
                      onChange={updateForm}
                      className={FIELD_CLASS}
                      required
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="counselling-phone">Phone Number *</FieldLabel>
                      <input
                        id="counselling-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={updateForm}
                        className={FIELD_CLASS}
                        required
                      />
                    </div>
                    <div>
                      <FieldLabel htmlFor="counselling-email">Email Address *</FieldLabel>
                      <input
                        id="counselling-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={updateForm}
                        className={FIELD_CLASS}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <FieldLabel htmlFor="counselling-qualification">
                        Current Qualification *
                      </FieldLabel>
                      <select
                        id="counselling-qualification"
                        name="qualification"
                        value={form.qualification}
                        onChange={updateForm}
                        className={FIELD_CLASS}
                        required
                      >
                        <option value="">Select qualification</option>
                        {QUALIFICATIONS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <FieldLabel htmlFor="counselling-course">Course Interested In *</FieldLabel>
                      <select
                        id="counselling-course"
                        name="course"
                        value={form.course}
                        onChange={updateForm}
                        className={FIELD_CLASS}
                        required
                      >
                        <option value="">Select a course</option>
                        {COURSES.map(({ id, title }) => (
                          <option key={id} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <FieldLabel htmlFor="counselling-city">Your City (optional)</FieldLabel>
                    <input
                      id="counselling-city"
                      name="city"
                      type="text"
                      autoComplete="address-level2"
                      placeholder="City"
                      value={form.city}
                      onChange={updateForm}
                      className={FIELD_CLASS}
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-300/40 bg-rose-500/10 px-4 py-3 text-xs font-semibold text-rose-200"
                    >
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-extrabold text-forest shadow-[0_6px_24px_rgba(53,169,214,0.22)] transition hover:bg-mint-dark disabled:opacity-60"
                  >
                    {submitting ? "Sending…" : "Book My Free Counselling"}
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </form>

                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[11px] leading-relaxed text-foam/80">
                  <ShieldCheck size={14} className="shrink-0 text-mint" />
                  Your details are only used to contact you about your enquiry.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
