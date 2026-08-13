import { AnimatePresence, motion } from "framer-motion";
import { FREE_SHIPPING, PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({ open, onClose, onCheckout }: CartDrawerProps) {
  const { cart, setQty, removeItem, subtotal, count } = useStore();

  const items = cart
    .map((item) => ({ ...item, product: PRODUCTS.find((p) => p.id === item.id)! }))
    .filter((item) => item.product);

  const remaining = Math.max(0, FREE_SHIPPING - subtotal);
  const progress = Math.min(100, (subtotal / FREE_SHIPPING) * 100);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-espresso/55 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="购物车"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-line bg-paper shadow-press"
          >
            {/* 头部 */}
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <h2 className="font-display text-xl font-black">
                购物车
                <span className="ml-2 text-sm font-semibold text-fade">
                  {count > 0 ? `${count} 件` : "空空如也"}
                </span>
              </h2>
              <button
                type="button"
                aria-label="关闭购物车"
                onClick={onClose}
                className="grid h-9 w-9 place-items-center border border-line bg-cream text-cocoa transition-all duration-300 hover:rotate-90 hover:border-ember hover:text-ember"
              >
                <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="m4 4 8 8M12 4l-8 8" />
                </svg>
              </button>
            </div>

            {items.length > 0 ? (
              <>
                {/* 包邮进度 */}
                <div className="border-b border-line bg-cream/70 px-5 py-3.5">
                  <p className="flex items-center gap-2 text-xs text-cocoa">
                    {remaining > 0 ? (
                      <>
                        还差
                        <span className="font-display text-sm font-black text-ember">¥{remaining}</span>
                        即可顺丰包邮
                      </>
                    ) : (
                      <span className="flex items-center gap-1.5 font-medium text-leaf">
                        <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m3 8.5 3.5 3.5L13 5" />
                        </svg>
                        已达包邮门槛，将安排顺丰发出
                      </span>
                    )}
                  </p>
                  <div className="mt-2 h-1.5 w-full bg-sand">
                    <div
                      className={`bar-fill h-full ${remaining > 0 ? "bg-gold" : "bg-leaf"}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>

                {/* 商品列表 */}
                <div className="thin-scroll flex-1 overflow-y-auto px-5 py-4">
                  <ul className="space-y-4">
                    {items.map(({ product, qty }) => (
                      <motion.li
                        key={product.id}
                        layout
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 24 }}
                        className="flex gap-3.5 border border-line bg-cream p-3 shadow-card"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-20 w-16 shrink-0 border border-line object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-display text-sm font-bold leading-snug">
                              {product.name}
                            </p>
                            <button
                              type="button"
                              aria-label={`移除 ${product.name}`}
                              onClick={() => removeItem(product.id)}
                              className="shrink-0 p-0.5 text-fade transition-colors hover:text-ember"
                            >
                              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                                <path d="m4 4 8 8M12 4l-8 8" />
                              </svg>
                            </button>
                          </div>
                          <p className="mt-0.5 text-[11px] text-fade">
                            {product.weight} · 单价 ¥{product.price}
                          </p>
                          <div className="mt-auto flex items-center justify-between pt-2">
                            <div className="flex items-center border border-line bg-paper">
                              <button
                                type="button"
                                aria-label="减少数量"
                                onClick={() => setQty(product.id, qty - 1)}
                                className="grid h-7 w-7 place-items-center text-cocoa transition-colors hover:bg-sand"
                              >
                                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M3 8h10" /></svg>
                              </button>
                              <span className="w-7 text-center font-display text-sm font-bold">{qty}</span>
                              <button
                                type="button"
                                aria-label="增加数量"
                                onClick={() => setQty(product.id, qty + 1)}
                                className="grid h-7 w-7 place-items-center text-cocoa transition-colors hover:bg-sand"
                              >
                                <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M8 3v10M3 8h10" /></svg>
                              </button>
                            </div>
                            <p className="font-display text-base font-black">
                              ¥{product.price * qty}
                            </p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </div>

                {/* 底部结算 */}
                <div className="border-t border-line bg-cream px-5 py-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-cocoa">小计</span>
                    <span className="font-display text-2xl font-black">
                      <span className="mr-0.5 text-base text-ember">¥</span>
                      {subtotal}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-fade">运费与优惠将在结算时计算 · 支持 7 天无理由退换</p>
                  <button
                    type="button"
                    onClick={onCheckout}
                    className="group mt-3.5 flex w-full items-center justify-center gap-2 bg-ink py-3.5 text-sm font-medium tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-ember"
                  >
                    去结算
                    <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                    </svg>
                  </button>
                </div>
              </>
            ) : (
              /* 空状态 */
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <svg viewBox="0 0 96 96" className="h-24 w-24 text-line" fill="none" aria-hidden="true">
                  <path d="M22 34h44l4 42H18l4-42Z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
                  <path d="M34 40V28a10 10 0 0 1 20 0v12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <ellipse cx="44" cy="58" rx="6" ry="8.5" stroke="currentColor" strokeWidth="2" transform="rotate(24 44 58)" />
                </svg>
                <p className="mt-5 font-display text-lg font-bold">购物车还是空的</p>
                <p className="mt-2 text-sm leading-relaxed text-fade">
                  去豆单里挑一袋刚下烘的豆子吧，本周批次数量有限。
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    window.setTimeout(() => {
                      document.getElementById("beans")?.scrollIntoView({ behavior: "smooth" });
                    }, 250);
                  }}
                  className="mt-6 border border-ink bg-cream px-6 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-ink hover:text-cream"
                >
                  去逛豆单
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
