import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ChevronDown, LogOut, ShieldCheck, UserRound } from "lucide-react";
import useAuth from "@/context/useAuth";

function initials(name) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

export default function AccountMenu() {
  const { user, ready, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");
  const menuRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return undefined;

    function closeOnOutsideClick(event) {
      if (!menuRef.current?.contains(event.target)) setOpen(false);
    }

    function closeOnEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  async function handleSignOut() {
    setError("");
    try {
      await logout();
      setOpen(false);
      navigate("/", { replace: true });
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  if (!ready) {
    return (
      <span
        className="inline-flex h-10 items-center rounded-full border border-white/15 px-4 text-xs font-bold text-white/60"
        role="status"
      >
        Checking...
      </span>
    );
  }

  if (!user) {
    return (
      <Link
        to="/login"
        className="inline-flex items-center justify-center rounded-full border border-mint/60 bg-mint px-4 py-2.5 text-sm font-extrabold text-forest transition hover:bg-mint-dark sm:px-5"
      >
        Sign in
      </Link>
    );
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => {
          setOpen((current) => !current);
          setError("");
        }}
        aria-label={`Account menu for ${user.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls="account-menu"
        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/20 bg-white/5 py-1 pl-1 pr-2 text-sm font-extrabold text-white transition hover:border-mint/60 hover:bg-white/10 sm:gap-2.5 sm:pr-3"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-mint text-xs font-black text-forest">
          {initials(user.name)}
        </span>
        <span className="hidden max-w-24 truncate sm:inline">{user.name}</span>
        <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} />
      </button>

      {open && (
        <div
          id="account-menu"
          role="menu"
          aria-label="Account options"
          className="absolute right-0 top-full z-[70] mt-3 w-64 overflow-hidden rounded-2xl border border-white/10 bg-[#092B40] p-2 text-white shadow-2xl"
        >
          <div className="border-b border-white/10 px-3 py-3">
            <p className="text-xs font-bold uppercase tracking-wider text-white/50">Signed in as</p>
            <p className="mt-1 truncate text-sm font-extrabold">{user.email}</p>
          </div>
          <Link
            to="/profile"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-white/85 transition hover:bg-white/5 hover:text-mint"
          >
            <UserRound size={17} className="text-mint" />
            Profile
          </Link>
          {user.role === "admin" && (
            <Link
              to="/admin"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-bold text-white/85 transition hover:bg-white/5 hover:text-mint"
            >
              <ShieldCheck size={17} className="text-mint" />
              Manage users
            </Link>
          )}
          <button
            type="button"
            role="menuitem"
            onClick={handleSignOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-bold text-white/85 transition hover:bg-white/5 hover:text-mint"
          >
            <LogOut size={17} className="text-mint" />
            Sign out
          </button>
          {error && (
            <p
              role="alert"
              className="mx-2 mb-2 rounded-lg bg-rose-500/10 px-3 py-2 text-xs font-semibold text-rose-200"
            >
              {error}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
