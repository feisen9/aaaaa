import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CATEGORY_LABELS,
  ROAST_LABELS,
  type Product,
} from "../data/products";
import { useStore } from "../context/StoreContext";
import { RoastDots } from "./ProductCard";

const BADGE_TONES: Record<string, string> = {
  ember: "bg-ember text-cream",
  leaf: "bg-leaf text-cream",
  gold: "bg-gold text-espresso",
};

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onGoCart: () => void;
}

export default function ProductModal({ product, onClose, onGoCart }: ProductModalProps) {
  const { addToCart, pushToast } = useStore();
  const [qty, setQty] = useState(1);
  const [barsIn, setBarsIn] = useState(false);

  useEffect(() => {
    if (product) {
      setQty(1);
      setBarsIn(false);
      const t = window.setTimeout(() => setBarsIn(true), 120);
      document.body.style.overflow = "hidden";
      return () => {
        window.clearTimeout(t);
        document.body.style.overflow = "";
      };
    }
  }, [product]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const handleAdd = () => {
    if (!product) return;
    addToCart(product.id, qty);
    pushToast(`已将「${product.name.split(" · ")[0]}」× ${qty} 加入购物车`);
    onClose();
    onGoCart();
  };

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center bg-espresso/60 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={product.name}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative grid max-h-[92vh] w-full max-w-4xl grid-cols-1 overflow-hidden border border-line bg-cream shadow-press md:grid-cols-2"
          >
            <button
              type="button"
              aria-label="关闭"
              onClick={onClose}
              className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center border border-line bg-cream/95 text-cocoa backdrop-blur transition-all duration-300 hover:rotate-90 hover:border-ember hover:text-ember"
            >
              <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="m4 4 8 8M12 4l-8 8" />
              </svg>
            </button>

            {/* 图片 */}
            <div className="relative h-56 overflow-hidden border-b border-line bg-sand sm:h-64 md:h-full md:border-b-0 md:border-r">
              <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              {product.badge && (
                <span className={`absolute left-4 top-4 px-2.5 py-1 text-[11px] font-bold tracking-[0.2em] ${BADGE_TONES[product.badge.tone]}`}>
                  {product.badge.text}
                </span>
              )}
            </div>

            {/* 详情 */}
            <div className="thin-scroll overflow-y-auto p-6 sm:p-8">
              <p className="kicker text-ember">{CATEGORY_LABELS[product.category]}</p>
              <h3 className="mt-2 font-display text-2xl font-black leading-tight sm:text-3xl">
                {product.name}
              </h3>
              <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.26em] text-fade">
                {product.en}
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <p className="font-display text-3xl font-black text-ember">
                  <span className="mr-0.5 text-lg">¥</span>
                  {product.price}
                </p>
                <p className="text-sm text-fade">{product.weight}</p>
                <p className="ml-auto text-[11px] tracking-wide text-leaf">满 ¥129 顺丰包邮</p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-cocoa">{product.desc}</p>

              {/* 产地信息 */}
              <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-y border-line py-4 text-sm">
                <div>
                  <dt className="text-[11px] tracking-wider text-fade">产地</dt>
                  <dd className="mt-0.5 font-medium">{product.origin}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-wider text-fade">处理法</dt>
                  <dd className="mt-0.5 font-medium">{product.process}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-wider text-fade">海拔</dt>
                  <dd className="mt-0.5 font-medium">{product.altitude}</dd>
                </div>
                <div>
                  <dt className="text-[11px] tracking-wider text-fade">烘焙度</dt>
                  <dd className="mt-1.5 flex items-center gap-2">
                    <RoastDots level={product.roast} />
                    <span className="text-xs text-cocoa">{ROAST_LABELS[product.roast]}</span>
                  </dd>
                </div>
              </dl>

              {/* 风味条 */}
              <div className="mt-5">
                <p className="text-[11px] font-medium tracking-[0.24em] text-fade">风味强度</p>
                <div className="mt-3 space-y-2.5">
                  {product.flavor.map((f, i) => (
                    <div key={f.label} className="flex items-center gap-3">
                      <span className="w-9 shrink-0 text-xs text-cocoa">{f.label}</span>
                      <div className="h-1.5 flex-1 bg-sand">
                        <div
                          className="bar-fill h-full bg-ember"
                          style={{
                            width: barsIn ? `${f.value * 20}%` : "0%",
                            transitionDelay: `${i * 90}ms`,
                          }}
                        />
                      </div>
                      <span className="w-8 text-right font-display text-xs font-bold text-roast">
                        {f.value}/5
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 风味标签 */}
              <div className="mt-5 flex flex-wrap gap-1.5">
                {product.notes.map((n) => (
                  <span key={n} className="border border-roast/25 bg-paper px-2.5 py-1 text-xs font-medium text-roast">
                    # {n}
                  </span>
                ))}
              </div>

              {/* 冲煮建议 */}
              <div className="mt-5 border border-line bg-paper/70 p-4">
                <p className="text-[11px] font-medium tracking-[0.24em] text-fade">冲煮建议</p>
                <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs text-cocoa">
                  {product.brewTips.map((tip) => (
                    <li key={tip} className="flex items-center gap-1.5">
                      <span className="h-1 w-1 shrink-0 rotate-45 bg-gold" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* 数量 + 加购 */}
              <div className="sticky bottom-0 mt-6 flex items-stretch gap-3 border-t border-line bg-cream pt-4">
                <div className="flex items-center border border-ink">
                  <button
                    type="button"
                    aria-label="减少数量"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="grid h-11 w-10 place-items-center transition-colors hover:bg-sand disabled:opacity-40"
                    disabled={qty <= 1}
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 8h10" /></svg>
                  </button>
                  <span className="w-10 text-center font-display text-base font-bold">{qty}</span>
                  <button
                    type="button"
                    aria-label="增加数量"
                    onClick={() => setQty((q) => Math.min(99, q + 1))}
                    className="grid h-11 w-10 place-items-center transition-colors hover:bg-sand"
                  >
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                  </button>
                </div>
                <button
                  type="button"
                  onClick={handleAdd}
                  className="flex-1 bg-ink px-4 text-sm font-medium tracking-wide text-cream transition-all duration-300 hover:bg-ember active:scale-[0.98]"
                >
                  加入购物车 · ¥{product.price * qty}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
