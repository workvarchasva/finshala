import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Facebook,
  Twitter,
  Youtube,
  Instagram,
  Linkedin,
  ArrowRight,
  Check,
  Loader2,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";
import Logo from "./Logo";
import { SITE, FOOTER_COLS } from "@/data/content";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState("idle");

  const subscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setState("loading");
    setTimeout(() => setState("success"), 900);
  };

  return (
    <footer data-testid="footer" className="px-2 pb-2 sm:px-4">
      <div className="noise relative overflow-hidden rounded-t-[36px] bg-forest text-white sm:rounded-t-[44px]">
        <div
          className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-mint/10 blur-[100px]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-none px-6 pt-16 sm:px-10 lg:px-12">
          <div className="flex flex-col items-center text-center">
            <Logo />
            <p className="mt-5 max-w-md text-sm leading-relaxed text-foam">
              Subscribe to our newsletter and we will keep you informed about upcoming webinars, new
              courses and everything happening in the Finshaala community.
            </p>
            <form
              onSubmit={subscribe}
              className="mt-6 flex w-full max-w-md items-center gap-2"
              data-testid="footer-newsletter-form"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email"
                data-testid="footer-newsletter-input"
                className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-white placeholder:text-white/40 outline-none transition focus:border-mint/60"
              />
              <button
                type="submit"
                data-testid="footer-newsletter-submit"
                disabled={state === "loading"}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-mint px-6 text-sm font-extrabold text-forest transition hover:bg-mint-dark disabled:opacity-60"
              >
                {state === "loading" ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : state === "success" ? (
                  <Check size={16} />
                ) : null}
                {state === "success" ? "Subscribed" : "Subscribe"}
                {state === "idle" && <ArrowRight size={15} />}
              </button>
            </form>
            {state === "success" && (
              <p className="mt-3 text-xs font-bold text-mint">
                You're on the list — see you at the next market open.
              </p>
            )}
          </div>

          <div className="mt-14 grid grid-cols-2 gap-10 border-t border-white/10 pt-12 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER_COLS.map((col) => (
              <div key={col.title}>
                <h4 className="text-sm font-extrabold uppercase tracking-widest text-mint">
                  {col.title}
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link to={l.to} className="text-sm text-white/65 transition hover:text-mint">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h4 className="text-sm font-extrabold uppercase tracking-widest text-mint">
                Contact
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li className="flex items-center gap-2">
                  <Mail size={14} className="shrink-0 text-mint" />
                  <a href={`mailto:${SITE.email}`} className="transition hover:text-mint">
                    {SITE.email}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone size={14} className="shrink-0 text-mint" />
                  <a
                    href={`tel:${SITE.phone.replace(/\s/g, "")}`}
                    className="transition hover:text-mint"
                  >
                    {SITE.phone}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin size={14} className="shrink-0 text-mint" /> {SITE.location}
                </li>
              </ul>
              <div className="mt-5 flex gap-2.5">
                {[Facebook, Twitter, Youtube, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    aria-label="Social media link"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white/70 transition hover:border-mint hover:text-mint"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-3 border-t border-white/10 py-8 text-center md:flex-row md:justify-between md:text-left">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-white/50">
              <a href="#" className="hover:text-mint">
                Disclaimer
              </a>
              <span>•</span>
              <a href="#" className="hover:text-mint">
                Privacy Policy
              </a>
              <span>•</span>
              <a href="#" className="hover:text-mint">
                Terms and Conditions
              </a>
            </div>
            <p className="text-xs text-white/50">
              © {new Date().getFullYear()} {SITE.name}. All rights reserved.
            </p>
          </div>
          <p className="pb-8 text-center text-[11px] leading-relaxed text-white/35">
            Disclaimer: Finshaala is an education platform. Our programs are for learning purposes
            only, do not constitute financial, investment or professional advice, and do not
            guarantee exam or career outcomes.
          </p>
        </div>
      </div>
    </footer>
  );
}
