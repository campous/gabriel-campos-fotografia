export function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.34em] sm:text-[11px] ${
        dark ? "text-white/70" : "text-[#8b8a90]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-px w-8 ${dark ? "bg-white/50" : "bg-white/35"}`}
      />
      {children}
    </p>
  );
}
