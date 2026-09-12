export function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] sm:text-xs ${
        dark ? "text-white/70" : "text-ash"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-8 ${dark ? "bg-white/40" : "bg-neutral-400"}`}
      />
      {children}
    </p>
  );
}