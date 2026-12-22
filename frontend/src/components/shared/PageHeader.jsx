import { Link, useLocation } from "react-router-dom";
import { ChevronRight } from "lucide-react";
import { DotsGrid } from "./Graphics";

export default function PageHeader({ title, subtitle }) {
  const { pathname } = useLocation();
  const crumb = (pathname.split("/").filter(Boolean)[0] || "")
    .replace(/-/g, " ")
    .replace(/^\w/, (c) => c.toUpperCase());

  return (
    <section className="noise relative overflow-hidden rounded-b-[36px] bg-gradient-to-b from-forest to-[#07201F] px-4 pb-16 pt-32 text-center sm:rounded-b-[44px] sm:pb-20 sm:pt-40">
      <div
        className="pointer-events-none absolute -top-32 left-1/2 h-72 w-[44rem] -translate-x-1/2 rounded-full bg-mint/15 blur-[110px]"
        aria-hidden="true"
      />
      <DotsGrid className="pointer-events-none absolute right-[6%] top-24 h-28 w-28 opacity-60" />
      <div className="relative">
        <h1 className="text-4xl font-black tracking-tight text-white sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl text-sm text-foam sm:text-base">{subtitle}</p>
        )}
        <nav className="mt-6 flex items-center justify-center gap-1.5 text-xs font-bold text-white/55">
          <Link to="/" className="transition hover:text-mint">
            Home
          </Link>
          {crumb && (
            <>
              <ChevronRight size={13} className="text-mint" />
              <span className="text-mint">{crumb}</span>
            </>
          )}
        </nav>
      </div>
    </section>
  );
}
