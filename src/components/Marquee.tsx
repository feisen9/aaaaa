import { MARQUEE_ITEMS } from "../data/products";

function Diamond() {
  return (
    <svg viewBox="0 0 10 10" className="mx-6 h-2 w-2 shrink-0 text-gold" aria-hidden="true">
      <rect x="2" y="2" width="6" height="6" fill="currentColor" transform="rotate(45 5 5)" />
    </svg>
  );
}

export default function Marquee() {
  const row = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative z-10 -mx-1 -rotate-1 border-y border-gold/25 bg-espresso py-3.5 shadow-press">
      <div className="marquee-track items-center">
        {row.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex shrink-0 items-center font-display text-sm font-medium uppercase tracking-[0.18em] text-milk/85"
          >
            {item}
            <Diamond />
          </span>
        ))}
      </div>
    </div>
  );
}
