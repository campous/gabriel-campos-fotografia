export function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`fade-enter flex items-center gap-3 text-[9px] font-medium uppercase tracking-[0.34em] sm:text-[10px] ${
        dark ? "text-white/70" : "text-white/40"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-7 ${dark ? "bg-white/50" : "bg-white/30"}`}
      />
      {children}
    </p>
  );
}
