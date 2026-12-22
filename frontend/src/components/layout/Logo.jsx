export default function Logo() {
  return (
    <span className="inline-flex items-center rounded-xl bg-white/90 px-2.5 py-1.5 shadow-lg ring-1 ring-white/60">
      <img
        src="/images/finshaala-logo.png"
        alt="Finshaala - School of Finance"
        width="136"
        height="52"
        className="h-auto w-[120px] object-contain sm:w-[136px]"
        data-testid="navbar-brand-logo"
      />
    </span>
  );
}
