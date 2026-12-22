import { ArrowRight } from "lucide-react";

export default function FeatureCard({ title, desc, children, dark = true }) {
  return (
    <div
      data-testid="feature-card"
      className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-7 pb-0 transition-all duration-300 sm:p-8 ${
        dark
          ? "border-white/10 bg-[#0B3737] hover:border-mint/35 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
          : "border-forest/10 bg-white hover:shadow-[0_18px_45px_rgba(10,43,42,0.1)]"
      }`}
    >
      <h3
        className={`text-xl font-extrabold tracking-tight sm:text-2xl ${dark ? "text-white" : "text-ink"}`}
      >
        {title}
      </h3>
      <p className={`mt-3 text-sm leading-relaxed ${dark ? "text-foam" : "text-sage"}`}>{desc}</p>
      <a
        href="#"
        onClick={(e) => e.preventDefault()}
        className={`mt-4 inline-flex items-center gap-1.5 text-sm font-extrabold ${dark ? "text-mint" : "text-mint-dark"}`}
      >
        Learn more
        <ArrowRight
          size={15}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      </a>
      <div className="relative mt-auto">{children}</div>
    </div>
  );
}
