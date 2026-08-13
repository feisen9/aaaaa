import { useState } from "react";
import { CATEGORY_LABELS, ROAST_LABELS, type Product } from "../data/products";
import { useStore } from "../context/StoreContext";

const BADGE_TONES: Record<string, string> = {
  ember: "bg-ember text-cream",
  leaf: "bg-leaf text-cream",
  gold: "bg-gold text-espresso",
};

export function RoastDots({ level, light = false }: { level: number; light?: boolean }) {
  return (
    <span className="flex items-center gap-1" title={ROAST_LABELS[level]}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full transition-colors ${
            i < level
              ? light
                ? "bg-gold"
                : "bg-roast"
              : light
                ? "border border-milk/30"
                : "border border-roast/40"
          }`}
        />
      ))}
    </span>
  );
}

interface ProductCardProps {
  product: Product;
  onOpen: () => void;
}

export default function ProductCard({ product, onOpen }: ProductCardProps) {
  const { addToCart, pushToast } = useStore();
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, 1);
    pushToast(`已将「${product.name.split(" · ")[0]}」加入购物车`);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen();
        }
      }}
      className="group cursor-pointer outline-none"
    >
      {/* 图片区 */}
      <div className="relative overflow-hidden border border-line bg-sand/70 shadow-card transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-press">
        <div className="relative aspect-[4/5] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
          />

          {/* 悬浮查看条 */}
          <div className="absolute inset-x-0 bottom-0 translate-y-full bg-espresso/90 py-2.5 text-center text-xs font-medium tracking-[0.28em] text-milk transition-transform duration-400 ease-out group-hover:translate-y-0 group-focus-visible:translate-y-0">
            查看详情
          </div>
        </div>

        {/* 徽章 */}
        {product.badge && (
          <span
            className={`absolute left-3 top-3 px-2.5 py-1 text-[11px] font-bold tracking-[0.2em] ${BADGE_TONES[product.badge.tone]}`}
          >
            {product.badge.text}
          </span>
        )}

        {/* 烘焙度 */}
        <span className="absolute right-3 top-3 flex items-center gap-1.5 border border-line bg-cream/95 px-2 py-1.5 backdrop-blur-sm">
          <RoastDots level={product.roast} />
        </span>

        {/* 快速加购 */}
        <button
          type="button"
          aria-label={`将 ${product.name} 加入购物车`}
          onClick={handleAdd}
          className={`absolute bottom-3 right-3 grid h-10 w-10 place-items-center border shadow-card transition-all duration-300 active:scale-90 ${
            justAdded
              ? "rotate-0 border-leaf bg-leaf text-cream"
              : "border-ink bg-cream text-ink hover:rotate-90 hover:border-ember hover:bg-ember hover:text-cream"
          }`}
        >
          {justAdded ? (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m3 8.5 3.5 3.5L13 5" />
            </svg>
          ) : (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
          )}
        </button>
      </div>

      {/* 信息区 */}
      <div className="mt-4">
        <p className="kicker text-[10px] text-fade">
          {CATEGORY_LABELS[product.category]} · {ROAST_LABELS[product.roast]}
        </p>
        <h3 className="mt-1.5 font-display text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-ember">
          {product.name}
        </h3>
        <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.24em] text-fade/80">
          {product.en}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.notes.map((n) => (
            <span
              key={n}
              className="border border-line bg-sand/60 px-2 py-0.5 text-[11px] text-cocoa transition-colors duration-300 group-hover:border-roast/30"
            >
              {n}
            </span>
          ))}
        </div>

        <div className="mt-3.5 flex items-baseline justify-between border-t border-line pt-3">
          <p className="font-display text-xl font-black">
            <span className="mr-0.5 text-sm font-bold text-ember">¥</span>
            {product.price}
          </p>
          <p className="text-xs text-fade">{product.weight}</p>
        </div>
      </div>
    </div>
  );
}
