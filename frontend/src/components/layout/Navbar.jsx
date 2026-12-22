import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
import Logo from "./Logo";
import AccountMenu from "./AccountMenu";
import { COURSES, NAV_LINKS } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [open]);

  const isActive = (path) => (path === "/" ? pathname === "/" : pathname.startsWith(path));

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-forest/90 backdrop-blur-md border-b border-mint/15" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-20 max-w-none items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Finshaala home" className="shrink-0">
          <Logo />
        </Link>

        <nav className="hidden items-center gap-7 xl:flex">
          {NAV_LINKS.map((l) => {
            const linkClass = `text-sm font-bold tracking-wide transition-colors duration-200 ${
              isActive(l.path) ? "text-mint" : "text-white/80 hover:text-mint"
            }`;

            if (l.path === "/courses") {
              return (
                <div key={l.path} className="group relative">
                  <Link
                    to={l.path}
                    data-testid="nav-link-courses"
                    className={`inline-flex items-center gap-1.5 ${linkClass}`}
                  >
                    {l.label}
                    <ChevronDown
                      size={14}
                      className="transition-transform group-hover:rotate-180"
                    />
                  </Link>
                  <div className="invisible absolute left-1/2 top-full z-[60] w-72 -translate-x-1/2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100">
                    <div className="rounded-2xl border border-white/10 bg-[#092B40] p-2 shadow-2xl">
                      <Link
                        to="/courses"
                        className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-extrabold text-mint transition hover:bg-white/5"
                      >
                        All programs <ArrowRight size={14} />
                      </Link>
                      {COURSES.map((course) => (
                        <Link
                          key={course.id}
                          to={`/courses/${course.id}`}
                          className="flex items-center justify-between rounded-xl px-3 py-2.5 text-xs font-semibold text-white/80 transition hover:bg-white/5 hover:text-mint"
                        >
                          {course.navTitle}
                          <ArrowRight size={14} className="text-mint" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <Link
                key={l.path}
                to={l.path}
                data-testid={`nav-link-${l.label.toLowerCase().replace(/\s/g, "-")}`}
                className={linkClass}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <AccountMenu />
          {/* Membership CTA temporarily hidden.
          <Link
            to="/membership"
            data-testid="navbar-join-cta"
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-mint px-5 py-2.5 text-sm font-extrabold text-forest transition-all duration-200 hover:bg-mint-dark hover:shadow-[0_4px_20px_rgba(0,230,176,0.35)] md:inline-flex"
          >
            Join Our Community
            <ArrowRight size={15} />
          </Link>
          */}
          <button
            data-testid="mobile-menu-toggle"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white xl:hidden"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-20 z-40 overflow-y-auto bg-forest/[0.98] backdrop-blur-xl xl:hidden"
          >
            <div className="flex min-h-full flex-col justify-between px-6 py-10">
              <nav className="flex flex-col gap-1">
                {NAV_LINKS.map((l, i) => (
                  <motion.div
                    key={l.path}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * i }}
                  >
                    <Link
                      to={l.path}
                      className={`flex items-center justify-between border-b border-white/10 py-4 text-2xl font-extrabold tracking-tight ${
                        isActive(l.path) ? "text-mint" : "text-white"
                      }`}
                    >
                      {l.label}
                      <ArrowRight size={20} className="text-mint" />
                    </Link>
                    {l.path === "/courses" && (
                      <div className="grid gap-1 border-b border-white/10 py-2 pl-4">
                        {COURSES.map((course) => (
                          <Link
                            key={course.id}
                            to={`/courses/${course.id}`}
                            className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-semibold text-white/70 transition hover:bg-white/5 hover:text-mint"
                          >
                            {course.navTitle}
                            <ArrowRight size={14} className="text-mint" />
                          </Link>
                        ))}
                      </div>
                    )}
                  </motion.div>
                ))}
              </nav>
              {/* Membership CTA temporarily hidden.
              <Link
                to="/membership"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-mint px-6 py-4 text-base font-extrabold text-forest"
              >
                Join Our Community <ArrowRight size={17} />
              </Link>
              */}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
