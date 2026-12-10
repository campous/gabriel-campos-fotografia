export function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`fade-enter text-[13px] font-medium ${
        dark ? "text-abyss/70" : "text-rock"
      }`}
    >
      {children}
    </p>
  );
}
