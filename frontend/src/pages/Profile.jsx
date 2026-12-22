import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Mail, Phone, ShieldCheck } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import Reveal from "@/components/shared/Reveal";
import useAuth from "@/context/useAuth";

function formatCreatedAt(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not available";
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
  }).format(date);
}

export default function Profile() {
  const { user } = useAuth();
  const isAdmin = user.role === "admin";

  const details = [
    { Icon: Mail, label: "Email address", value: user.email },
    { Icon: Phone, label: "Phone number", value: user.phone },
    { Icon: ShieldCheck, label: "Role", value: isAdmin ? "Administrator" : "Student" },
    { Icon: CalendarDays, label: "Member since", value: formatCreatedAt(user.createdAt) },
  ];

  return (
    <>
      <PageHeader title="Profile" subtitle="Your account details, all in one place." />
      <section className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <div className="rounded-[24px] border border-forest/10 bg-white p-7 shadow-[0_2px_18px_rgba(10,43,42,0.05)] sm:p-10">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-forest text-3xl font-black text-mint">
                  {user.name.trim().charAt(0).toUpperCase()}
                </span>
                <div className="min-w-0">
                  <h2 className="break-words text-2xl font-extrabold tracking-tight text-ink">
                    {user.name}
                  </h2>
                  <p className="mt-1 break-words text-sm text-sage">{user.email}</p>
                  <span className="mt-3 inline-flex rounded-full bg-mint/20 px-3 py-1 text-xs font-extrabold uppercase tracking-widest text-mint-dark">
                    {isAdmin ? "Administrator" : "Student"}
                  </span>
                </div>
              </div>
              <p className="mt-8 text-sm leading-relaxed text-sage">
                Continue your FRM, CFA and Advanced Derivatives learning from where you left off.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/courses"
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-8 py-3.5 text-sm font-extrabold text-forest shadow-[0_4px_20px_rgba(53,169,214,0.25)] transition hover:bg-mint-dark"
                >
                  Explore courses <ArrowRight size={16} />
                </Link>
                {isAdmin && (
                  <Link
                    to="/admin"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-8 py-3.5 text-sm font-extrabold text-mint transition hover:bg-pine"
                  >
                    Manage users
                  </Link>
                )}
              </div>
            </div>
          </Reveal>

          <div className="space-y-5 lg:col-span-2">
            {details.map(({ Icon, label, value }, i) => (
              <Reveal key={label} delay={i * 0.07}>
                <div className="flex items-center gap-4 rounded-2xl border border-forest/10 bg-white p-6 shadow-[0_2px_14px_rgba(10,43,42,0.04)]">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-mint">
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-sage">
                      {label}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-bold text-ink">{value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
