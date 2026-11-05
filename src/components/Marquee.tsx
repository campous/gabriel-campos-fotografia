import { portfolioCategories } from "@/data/portfolio";
import { site } from "@/config/site";

export function Marquee() {
  const sequence = [
    ...portfolioCategories.map((category) => category.label),
    site.brand.tagline,
  ];

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-white/10 bg-paper py-5"
    >
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((half) => (
          <div key={half} className="flex items-center">
            {sequence.map((item, index) => (
              <span key={`${half}-${index}`} className="flex items-center">
                <span
                  className={
                    index === sequence.length - 1
                      ? "font-display text-2xl italic tracking-wide text-white/80 sm:text-[26px]"
                      : "text-[11px] font-medium uppercase tracking-[0.32em] text-white/55"
                  }
                >
                  {item}
                </span>
                <span className="mx-7 h-1 w-1 shrink-0 rounded-full bg-white/30" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}