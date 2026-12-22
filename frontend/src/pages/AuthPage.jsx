import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowRight, Eye, EyeOff } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import useAuth from "@/context/useAuth";
import { IMAGES } from "@/data/content";

function safeNextPath(value) {
  if (value?.startsWith("/") && !value.startsWith("//")) {
    return value;
  }
  return "/";
}

function FieldError({ id, children }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-1.5 text-xs font-semibold text-rose-700">
      {children}
    </p>
  );
}

export default function AuthPage({ mode }) {
  const isRegister = mode === "register";
  const { user, ready, login, register } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const nextPath = safeNextPath(searchParams.get("next"));

  useEffect(() => {
    if (ready && user) {
      navigate(nextPath, { replace: true });
    }
  }, [navigate, nextPath, ready, user]);

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => {
      if (!current[name]) return current;
      const next = { ...current };
      delete next[name];
      return next;
    });
    setFormError("");
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setFormError("");
    setFieldErrors({});

    const clientErrors = {};
    if (form.password.length < 6) {
      clientErrors.password = "Password must be at least 6 characters.";
    }
    if (isRegister && form.confirmPassword !== form.password) {
      clientErrors.confirmPassword = "Passwords do not match.";
    }
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitting(false);
      return;
    }

    try {
      if (isRegister) {
        await register({
          name: form.name,
          phone: form.phone,
          email: form.email,
          password: form.password,
        });
      } else {
        await login({ email: form.email, password: form.password });
      }

      navigate(nextPath, { replace: true });
    } catch (error) {
      setFormError(error.message);
      if (Array.isArray(error.details)) {
        setFieldErrors(
          Object.fromEntries(error.details.map(({ field, message }) => [field, message])),
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <PageHeader
        title={isRegister ? "Create account" : "Sign in"}
        subtitle={
          isRegister
            ? "Join Finshala and start your FRM, CFA and derivatives journey."
            : "Welcome back. Continue your FRM, CFA and derivatives learning."
        }
      />
      <section className="mx-auto max-w-none px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[24px] border border-forest/10 bg-white shadow-[0_2px_18px_rgba(10,43,42,0.05)] lg:grid-cols-2">
          <div className="relative isolate hidden min-h-[560px] flex-col justify-end p-10 text-white lg:flex">
            <img
              src={IMAGES.classroom}
              alt="Students learning finance in a classroom"
              className="absolute inset-0 -z-20 h-full w-full object-cover"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#071D31] via-forest/50 to-transparent" />
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mint">
              Finshala Institute
            </p>
            <p className="mt-3 max-w-sm text-balance text-3xl font-black leading-tight tracking-tight">
              Master <span className="text-mint">FRM, CFA</span> and Advanced Derivatives.
            </p>
          </div>

          <div className="p-6 text-ink sm:p-10 lg:p-12">
            <div className="mb-7">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-mint-dark">
                Finshala account
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight">
                {isRegister ? "Create your account" : "Sign in"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-ink/65">
                {isRegister
                  ? "It only takes a moment to get started."
                  : "Enter your email and password to continue."}
              </p>
            </div>

            {formError && (
              <div
                className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-800"
                role="alert"
                aria-live="polite"
              >
                {formError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {isRegister && (
                <>
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-sm font-extrabold">
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      maxLength={120}
                      required
                      value={form.name}
                      onChange={updateField}
                      aria-invalid={Boolean(fieldErrors.name)}
                      aria-describedby={fieldErrors.name ? "name-error" : undefined}
                      className="w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3 text-sm outline-none transition placeholder:text-ink/40 focus:border-mint-dark focus:ring-4 focus:ring-mint/15 aria-[invalid=true]:border-rose-500"
                      placeholder="Your name"
                    />
                    <FieldError id="name-error">{fieldErrors.name}</FieldError>
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-1.5 block text-sm font-extrabold">
                      Phone number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      maxLength={30}
                      required
                      value={form.phone}
                      onChange={updateField}
                      aria-invalid={Boolean(fieldErrors.phone)}
                      aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
                      className="w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3 text-sm outline-none transition placeholder:text-ink/40 focus:border-mint-dark focus:ring-4 focus:ring-mint/15 aria-[invalid=true]:border-rose-500"
                      placeholder="+91 98765 43210"
                    />
                    <FieldError id="phone-error">{fieldErrors.phone}</FieldError>
                  </div>
                </>
              )}

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-extrabold">
                  Email address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  value={form.email}
                  onChange={updateField}
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? "email-error" : undefined}
                  className="w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3 text-sm outline-none transition placeholder:text-ink/40 focus:border-mint-dark focus:ring-4 focus:ring-mint/15 aria-[invalid=true]:border-rose-500"
                  placeholder="you@example.com"
                />
                <FieldError id="email-error">{fieldErrors.email}</FieldError>
              </div>

              <div>
                <label htmlFor="password" className="mb-1.5 block text-sm font-extrabold">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    maxLength={72}
                    required
                    value={form.password}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.password)}
                    aria-describedby={fieldErrors.password ? "password-error" : undefined}
                    className="w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3 pr-12 text-sm outline-none transition placeholder:text-ink/40 focus:border-mint-dark focus:ring-4 focus:ring-mint/15 aria-[invalid=true]:border-rose-500"
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute inset-y-0 right-0 inline-flex w-12 items-center justify-center rounded-r-xl text-ink/55 transition hover:text-forest focus-visible:outline focus-visible:outline-2 focus-visible:outline-mint-dark"
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                <FieldError id="password-error">{fieldErrors.password}</FieldError>
              </div>

              {isRegister && (
                <div>
                  <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-extrabold">
                    Confirm password
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showPassword ? "text" : "password"}
                    autoComplete="new-password"
                    maxLength={72}
                    required
                    value={form.confirmPassword}
                    onChange={updateField}
                    aria-invalid={Boolean(fieldErrors.confirmPassword)}
                    aria-describedby={
                      fieldErrors.confirmPassword ? "confirm-password-error" : undefined
                    }
                    className="w-full rounded-xl border border-ink/15 bg-cream/60 px-4 py-3 text-sm outline-none transition placeholder:text-ink/40 focus:border-mint-dark focus:ring-4 focus:ring-mint/15 aria-[invalid=true]:border-rose-500"
                    placeholder="Re-enter your password"
                  />
                  <FieldError id="confirm-password-error">{fieldErrors.confirmPassword}</FieldError>
                </div>
              )}

              <button
                type="submit"
                disabled={submitting || !ready}
                className="group mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-mint px-6 py-3.5 text-sm font-extrabold text-forest shadow-[0_4px_20px_rgba(53,169,214,0.24)] transition hover:bg-mint-dark hover:shadow-[0_6px_25px_rgba(53,169,214,0.35)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting
                  ? isRegister
                    ? "Creating account..."
                    : "Signing in..."
                  : isRegister
                    ? "Create account"
                    : "Sign in"}
                {!submitting && (
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                )}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-ink/65">
              {isRegister ? "Already have an account?" : "New to Finshala?"}{" "}
              <Link
                to={`${isRegister ? "/login" : "/register"}${searchParams.get("next") ? `?next=${encodeURIComponent(searchParams.get("next"))}` : ""}`}
                className="font-extrabold text-mint-dark underline-offset-4 hover:underline"
              >
                {isRegister ? "Sign in" : "Create an account"}
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
