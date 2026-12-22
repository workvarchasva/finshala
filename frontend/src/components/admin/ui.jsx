import { useEffect, useRef } from "react";
import { Loader2, X } from "lucide-react";

const TONES = {
  published: "bg-mint/20 text-mint-dark",
  active: "bg-mint/20 text-mint-dark",
  create: "bg-mint/20 text-mint-dark",
  draft: "bg-foam/40 text-pine",
  update: "bg-forest/10 text-forest",
  archived: "bg-sage/20 text-ink/70",
  inactive: "bg-sage/20 text-ink/70",
  user: "bg-cream text-pine ring-1 ring-forest/10",
  admin: "bg-forest text-mint",
  delete: "bg-rose-100 text-rose-700",
  upload: "bg-pine/10 text-pine",
};

export function Badge({ value }) {
  if (!value) return <span className="text-sage/70">—</span>;
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-extrabold capitalize ${TONES[value] ?? "bg-cream text-ink/70"}`}
    >
      {value}
    </span>
  );
}

export function Tag({ value }) {
  if (!value) return <span className="text-sage/70">—</span>;
  return (
    <span className="inline-flex rounded-md bg-forest/5 px-2 py-1 text-xs font-bold capitalize text-forest">
      {String(value).replace(/-/g, " ")}
    </span>
  );
}

export function formatDateTime(value) {
  if (!value) return "—";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(date);
}

export function Modal({ title, subtitle, onClose, children, footer, wide = false }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    panelRef.current?.focus();
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      previous?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close dialog"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 bg-forest/60 backdrop-blur-sm"
      />
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        className={`relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl outline-none sm:rounded-[24px] ${wide ? "sm:max-w-4xl" : "sm:max-w-xl"}`}
      >
        <header className="flex items-start justify-between gap-4 border-b border-forest/10 px-6 py-5">
          <div className="min-w-0">
            <h2 className="truncate text-xl font-black tracking-tight text-ink">{title}</h2>
            {subtitle && <p className="mt-0.5 truncate text-sm text-sage">{subtitle}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="rounded-full p-2 text-sage transition hover:bg-cream hover:text-ink"
          >
            <X size={18} />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
        {footer && (
          <footer className="border-t border-forest/10 bg-cream px-6 py-4">{footer}</footer>
        )}
      </div>
    </div>
  );
}

export function ConfirmDialog({
  title,
  message,
  confirmLabel = "Delete",
  busy,
  error,
  onConfirm,
  onClose,
}) {
  return (
    <Modal
      title={title}
      onClose={busy ? () => {} : onClose}
      footer={
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            className="rounded-full border border-forest/10 bg-white px-5 py-2.5 text-sm font-extrabold text-ink transition hover:bg-cream disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full bg-rose-600 px-5 py-2.5 text-sm font-extrabold text-white transition hover:bg-rose-700 disabled:opacity-60"
          >
            {busy && <Loader2 size={15} className="animate-spin" />}
            {confirmLabel}
          </button>
        </div>
      }
    >
      <p className="text-sm leading-6 text-ink/70">{message}</p>
      {error && (
        <p
          role="alert"
          className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700"
        >
          {error}
        </p>
      )}
    </Modal>
  );
}
