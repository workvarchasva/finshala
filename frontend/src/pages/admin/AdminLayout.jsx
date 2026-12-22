import { useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { ArrowLeft, LogOut, Menu, X } from "lucide-react";
import Logo from "@/components/layout/Logo";
import useAuth from "@/context/useAuth";
import { adminSections } from "./sections";

function SidebarContent({ onNavigate }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function signOut() {
    await logout();
    navigate("/", { replace: true });
  }

  return (
    <div className="flex h-full flex-col">
      <div className="px-5 pb-4 pt-6">
        <Link to="/" onClick={onNavigate} aria-label="Finshala website">
          <Logo />
        </Link>
        <p className="mt-4 text-[11px] font-extrabold uppercase tracking-[0.2em] text-mint">
          Admin portal
        </p>
      </div>

      <nav aria-label="Admin sections" className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        {adminSections.map((section) => {
          const Icon = section.icon;
          return (
            <NavLink
              key={section.key}
              to={`/admin/${section.path}`}
              onClick={onNavigate}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-2xl px-3 py-2 text-sm font-bold transition ${
                  isActive
                    ? "bg-white/12 text-white shadow-inner"
                    : "text-white/65 hover:bg-white/8 hover:text-white"
                }`
              }
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/10 text-mint">
                <Icon size={17} />
              </span>
              {section.label}
            </NavLink>
          );
        })}
      </nav>

      <div className="space-y-2 border-t border-white/10 p-4">
        <Link
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold text-white/65 transition hover:bg-white/8 hover:text-white"
        >
          <ArrowLeft size={15} /> Back to website
        </Link>
        <div className="flex items-center gap-3 rounded-2xl bg-white/8 p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mint text-sm font-black text-forest">
            {user.name.trim().charAt(0).toUpperCase()}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-extrabold text-white">{user.name}</p>
            <p className="truncate text-xs text-white/55">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={signOut}
            aria-label="Sign out"
            title="Sign out"
            className="rounded-full p-2 text-white/65 transition hover:bg-white/10 hover:text-white"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-gradient-to-b from-forest via-[#0B2B40] to-[#071D31] lg:block">
        <SidebarContent />
      </aside>

      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-forest/10 bg-white/90 px-4 py-3 backdrop-blur lg:hidden">
        <Link to="/admin" aria-label="Admin home">
          <Logo />
        </Link>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open admin menu"
          className="rounded-full border border-forest/10 p-2.5 text-ink"
        >
          <Menu size={20} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
          />
          <aside className="relative h-full w-72 max-w-[85%] bg-gradient-to-b from-forest via-[#0B2B40] to-[#071D31]">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 rounded-full p-2 text-white/70 hover:bg-white/10"
            >
              <X size={18} />
            </button>
            <SidebarContent onNavigate={() => setOpen(false)} />
          </aside>
        </div>
      )}

      <main className="px-4 py-6 sm:px-8 sm:py-8 lg:ml-64">
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
