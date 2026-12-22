import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-200 active:scale-[0.97] whitespace-nowrap";

export function MintBtn({
  to,
  href,
  children,
  className = "",
  onClick,
  type = "button",
  testid,
  size = "md",
  icon = true,
  disabled = false,
}) {
  const sizes = {
    md: "px-6 py-3 text-sm sm:text-base",
    sm: "px-4 py-2 text-xs sm:text-sm",
    lg: "px-8 py-4 text-base",
  };
  const cls = `${base} ${sizes[size]} bg-mint text-forest shadow-[0_4px_20px_rgba(0,230,176,0.25)] hover:bg-mint-dark hover:shadow-[0_6px_28px_rgba(0,230,176,0.4)] ${disabled ? "opacity-60 pointer-events-none" : ""} ${className}`;
  const inner = (
    <>
      {children}
      {icon && (
        <ArrowRight
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} data-testid={testid} onClick={onClick}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} data-testid={testid} onClick={onClick}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} data-testid={testid} disabled={disabled}>
      {inner}
    </button>
  );
}

export function DarkBtn({
  to,
  href,
  children,
  className = "",
  onClick,
  type = "button",
  testid,
  size = "md",
  icon = false,
}) {
  const sizes = {
    md: "px-6 py-3 text-sm sm:text-base",
    sm: "px-4 py-2 text-xs sm:text-sm",
    lg: "px-8 py-4 text-base",
  };
  const cls = `${base} ${sizes[size]} bg-pine text-white border border-white/15 hover:bg-[#0E4646] hover:border-mint/40 ${className}`;
  const inner = (
    <>
      {children}
      {icon && (
        <ArrowRight
          size={17}
          className="transition-transform duration-200 group-hover:translate-x-1"
        />
      )}
    </>
  );
  if (to)
    return (
      <Link to={to} className={cls} data-testid={testid} onClick={onClick}>
        {inner}
      </Link>
    );
  if (href)
    return (
      <a href={href} className={cls} data-testid={testid} onClick={onClick}>
        {inner}
      </a>
    );
  return (
    <button type={type} onClick={onClick} className={cls} data-testid={testid}>
      {inner}
    </button>
  );
}

export function ArrowLink({ to, children, className = "", dark = false }) {
  const cls = `inline-flex items-center gap-1.5 text-sm font-extrabold ${dark ? "text-mint-dark" : "text-mint"} hover:underline underline-offset-4 ${className}`;
  return (
    <Link to={to} className={cls}>
      {children}
      <ArrowRight size={15} className="transition-transform duration-200 hover:translate-x-0.5" />
    </Link>
  );
}
