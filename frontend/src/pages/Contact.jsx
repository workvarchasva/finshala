import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Reveal from "@/components/shared/Reveal";
import { publicApi } from "@/api/client";
import { COURSES, SITE } from "../data/content";

const INFO = [
  { Icon: Mail, label: "Email us", value: SITE.email, href: `mailto:${SITE.email}` },
  {
    Icon: Phone,
    label: "Call us",
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s/g, "")}`,
  },
  { Icon: MapPin, label: "Find us", value: SITE.location },
];

const EMPTY_FORM = { name: "", email: "", phone: "", qualification: "", course: "", city: "" };
const QUALIFICATIONS = ["Undergraduate", "Graduate", "Working professional", "Other"];

export default function Contact() {
  const [state, setState] = useState("idle");
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    setState("loading");
    setError("");
    try {
      await publicApi.submitEnquiry(form);
      setState("success");
    } catch (requestError) {
      const detail = requestError.details?.[0]?.message;
      setError(detail ? `${requestError.message} ${detail}` : requestError.message);
      setState("idle");
    }
  };

  const reset = () => {
    setForm(EMPTY_FORM);
    setState("idle");
  };

  const field =
    "w-full rounded-xl border border-forest/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-sage/70 outline-none transition focus:border-mint-dark focus:ring-2 focus:ring-mint/30";

  return (
    <>
      <PageHeader
        title={
          <>
            Contact <span className="text-mint">us</span>
          </>
        }
        subtitle="Questions about courses or partnerships? We reply within one business day."
      />
      <section className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-[24px] border border-forest/10 bg-white p-7 shadow-[0_2px_18px_rgba(10,43,42,0.05)] sm:p-10">
              {state === "success" ? (
                <div
                  className="flex flex-col items-center py-14 text-center"
                  data-testid="contact-success"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-mint/20 text-mint-dark">
                    <Check size={30} strokeWidth={3} />
                  </span>
                  <h3 className="mt-6 text-2xl font-extrabold text-ink">Message sent!</h3>
                  <p className="mt-2 max-w-sm text-sm text-sage">
                    Thanks for reaching out — our team will get back to you within one business day.
                  </p>
                  <button
                    onClick={reset}
                    className="mt-6 rounded-full bg-forest px-6 py-3 text-sm font-extrabold text-mint transition hover:bg-pine"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={submit} className="space-y-5" data-testid="contact-form">
                  <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                    Request a callback
                  </h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        Full name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required

                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Jane Trader"
                        className={field}
                        data-testid="contact-name-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required

                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="jane@email.com"
                        className={field}
                        data-testid="contact-email-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        Phone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        required

                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className={field}
                        data-testid="contact-phone-input"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-qualification"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        Current qualification
                      </label>
                      <select
                        id="contact-qualification"
                        required
                        value={form.qualification}
                        onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                        className={field}
                        data-testid="contact-qualification-input"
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
                      <label
                        htmlFor="contact-course"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        Course interested in
                      </label>
                      <select
                        id="contact-course"
                        required
                        value={form.course}
                        onChange={(e) => setForm({ ...form, course: e.target.value })}
                        className={field}
                        data-testid="contact-course-input"
                      >
                        <option value="">Select a course</option>
                        {COURSES.map(({ id, title }) => (
                          <option key={id} value={title}>
                            {title}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label
                        htmlFor="contact-city"
                        className="mb-1.5 block text-xs font-extrabold uppercase tracking-widest text-sage"
                      >
                        City (optional)
                      </label>
                      <input
                        id="contact-city"
                        name="city"
                        type="text"

                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        placeholder="Your city"
                        className={field}
                        data-testid="contact-city-input"
                      />
                    </div>
                  </div>
                  {error && (
                    <p
                      role="alert"
                      className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
                    >
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={state === "loading"}
                    data-testid="contact-form-submit"
                    className="inline-flex items-center gap-2 rounded-full bg-mint px-8 py-3.5 text-sm font-extrabold text-forest shadow-[0_4px_20px_rgba(0,230,176,0.25)] transition hover:bg-mint-dark disabled:opacity-60"
                  >
                    {state === "loading" ? (
                      <Loader2 size={16} className="animate-spin" />
                    ) : (
                      <Send size={16} />
                    )}
                    {state === "loading" ? "Sending…" : "Send Message"}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
          <div className="space-y-5 lg:col-span-2">
            {INFO.map(({ Icon, label, value, href }, i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-[0_2px_14px_rgba(10,43,42,0.04)]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-mint">
                    <Icon size={20} />
                  </span>
                  <div>
                    <p className="text-xs font-extrabold uppercase tracking-widest text-sage">
                      {label}
                    </p>
                    {href ? (
                      <a
                        href={href}
                        className="mt-0.5 inline-block text-sm font-bold text-ink transition hover:text-mint-dark"
                      >
                        {value}
                      </a>
                    ) : (
                      <p className="mt-0.5 text-sm font-bold text-ink">{value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
            <Reveal delay={0.2}>
              <div className="noise rounded-[24px] bg-forest p-8 text-white">
                <h3 className="text-xl font-extrabold tracking-tight">
                  Prefer live answers? <span className="text-mint">Join the next Q&amp;A.</span>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-foam">
                  Members get direct access to mentors every week — ask anything about charts, risk
                  or psychology.
                </p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-extrabold text-forest transition hover:bg-mint-dark"
                >
                  See Live Sessions
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
