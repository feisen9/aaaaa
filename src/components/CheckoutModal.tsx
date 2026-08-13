import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FREE_SHIPPING, PRODUCTS } from "../data/products";
import { useStore } from "../context/StoreContext";

type Step = "form" | "processing" | "success";

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

export default function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { cart, subtotal, clearCart, pushToast } = useStore();
  const [step, setStep] = useState<Step>("form");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [pay, setPay] = useState("wechat");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [orderNo, setOrderNo] = useState("");
  const timers = useRef<number[]>([]);

  const shipping = subtotal >= FREE_SHIPPING || subtotal === 0 ? 0 : 8;
  const total = subtotal + shipping;

  useEffect(() => {
    if (open) {
      setStep("form");
      setErrors({});
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    return () => timers.current.forEach((t) => window.clearTimeout(t));
  }, []);

  const items = cart
    .map((item) => ({ ...item, product: PRODUCTS.find((p) => p.id === item.id)! }))
    .filter((item) => item.product);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "请填写收货人姓名";
    if (!/^1[3-9]\d{9}$/.test(phone.trim())) errs.phone = "请填写正确的 11 位手机号";
    if (address.trim().length < 5) errs.address = "请填写详细的收货地址";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handlePay = () => {
    if (!validate()) return;
    setStep("processing");
    timers.current.push(
      window.setTimeout(() => {
        setOrderNo(`SY-${new Date().getFullYear()}${String(Date.now()).slice(-8)}`);
        setStep("success");
      }, 1500)
    );
  };

  const handleFinish = () => {
    clearCart();
    pushToast("订单已创建，豆子将在 48 小时内发出");
    setName("");
    setPhone("");
    setAddress("");
    onClose();
  };

  const inputCls = (key: string) =>
    `w-full border bg-cream px-3.5 py-2.5 text-sm outline-none transition-colors duration-300 placeholder:text-fade/60 ${
      errors[key] ? "border-ember" : "border-line focus:border-ink"
    }`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-espresso/60 backdrop-blur-[3px] sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={step === "processing" ? undefined : onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="模拟结算"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 320, damping: 32 }}
            className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto thin-scroll border border-line bg-paper shadow-press"
          >
            {/* 表单 */}
            {step === "form" && (
              <div className="fade-swap p-6 sm:p-8">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="kicker text-ember">Checkout</p>
                    <h3 className="mt-1.5 font-display text-2xl font-black">确认订单</h3>
                  </div>
                  <button
                    type="button"
                    aria-label="关闭结算"
                    onClick={onClose}
                    className="grid h-9 w-9 place-items-center border border-line bg-cream text-cocoa transition-all duration-300 hover:rotate-90 hover:border-ember hover:text-ember"
                  >
                    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                      <path d="m4 4 8 8M12 4l-8 8" />
                    </svg>
                  </button>
                </div>

                {/* 订单摘要 */}
                <div className="mt-5 border border-line bg-cream">
                  <ul className="divide-y divide-line">
                    {items.map(({ product, qty }) => (
                      <li key={product.id} className="flex items-center gap-3 px-4 py-2.5">
                        <img src={product.image} alt="" className="h-11 w-9 shrink-0 border border-line object-cover" />
                        <span className="min-w-0 flex-1 truncate text-sm font-medium">{product.name}</span>
                        <span className="text-xs text-fade">×{qty}</span>
                        <span className="font-display text-sm font-bold">¥{product.price * qty}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="space-y-1 border-t border-line px-4 py-3 text-sm">
                    <div className="flex justify-between text-cocoa">
                      <span>运费</span>
                      <span>{shipping === 0 ? <span className="font-medium text-leaf">免运费</span> : `¥${shipping}`}</span>
                    </div>
                    <div className="flex justify-between text-base font-bold">
                      <span>合计</span>
                      <span className="font-display text-lg text-ember">¥{total}</span>
                    </div>
                  </div>
                </div>

                {/* 收货信息 */}
                <div className="mt-5 space-y-3.5">
                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="co-name" className="mb-1.5 block text-xs font-medium tracking-wider text-cocoa">收货人</label>
                      <input id="co-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="怎么称呼你？" className={inputCls("name")} />
                      {errors.name && <p className="mt-1 text-[11px] text-ember">{errors.name}</p>}
                    </div>
                    <div>
                      <label htmlFor="co-phone" className="mb-1.5 block text-xs font-medium tracking-wider text-cocoa">手机号</label>
                      <input id="co-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="用于配送联系" inputMode="numeric" className={inputCls("phone")} />
                      {errors.phone && <p className="mt-1 text-[11px] text-ember">{errors.phone}</p>}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="co-addr" className="mb-1.5 block text-xs font-medium tracking-wider text-cocoa">收货地址</label>
                    <textarea
                      id="co-addr"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="省市区 + 详细地址（豆子怕潮，请尽量填写可签收的地址）"
                      rows={2}
                      className={`${inputCls("address")} resize-none`}
                    />
                    {errors.address && <p className="mt-1 text-[11px] text-ember">{errors.address}</p>}
                  </div>

                  {/* 支付方式 */}
                  <div>
                    <p className="mb-1.5 text-xs font-medium tracking-wider text-cocoa">支付方式（模拟）</p>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: "wechat", label: "微信支付" },
                        { key: "alipay", label: "支付宝" },
                        { key: "card", label: "银行卡" },
                      ].map((m) => (
                        <button
                          key={m.key}
                          type="button"
                          onClick={() => setPay(m.key)}
                          className={`flex items-center justify-center gap-1.5 border px-2 py-2.5 text-xs font-medium transition-all duration-300 ${
                            pay === m.key
                              ? "border-ink bg-ink text-cream shadow-card"
                              : "border-line bg-cream text-cocoa hover:border-ink"
                          }`}
                        >
                          <span className={`h-2 w-2 rounded-full ${pay === m.key ? "bg-gold" : "bg-line"}`} />
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handlePay}
                  className="mt-6 w-full bg-ink py-3.5 text-sm font-medium tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-ember"
                >
                  确认支付 · ¥{total}
                </button>
                <p className="mt-3 text-center text-[11px] text-fade">
                  本页面为演示环境，不会产生真实扣款与订单
                </p>
              </div>
            )}

            {/* 支付处理中 */}
            {step === "processing" && (
              <div className="fade-swap flex flex-col items-center px-8 py-20 text-center">
                <svg viewBox="0 0 48 48" className="h-14 w-14 animate-spin text-ember" fill="none" aria-hidden="true">
                  <circle cx="24" cy="24" r="20" stroke="var(--color-sand)" strokeWidth="4" />
                  <path d="M44 24a20 20 0 0 0-20-20" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                </svg>
                <p className="mt-6 font-display text-xl font-bold">正在处理支付…</p>
                <p className="mt-2 text-sm text-fade">烘焙师正在为你预留本周批次</p>
              </div>
            )}

            {/* 成功 */}
            {step === "success" && (
              <div className="fade-swap flex flex-col items-center px-8 py-14 text-center">
                <svg viewBox="0 0 56 56" className="h-20 w-20" aria-hidden="true">
                  <circle className="draw-circle" cx="28" cy="28" r="25" fill="none" stroke="var(--color-leaf)" strokeWidth="3" strokeLinecap="round" />
                  <path className="draw-tick" d="M17 29.5 25 37l14-16" fill="none" stroke="var(--color-leaf)" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <h3 className="mt-5 font-display text-2xl font-black">支付成功！</h3>
                <p className="mt-2 font-display text-sm font-semibold tracking-[0.2em] text-ember">
                  订单号 {orderNo}
                </p>
                <p className="mt-4 max-w-xs text-sm leading-relaxed text-cocoa">
                  你的豆子已锁定本周烘焙批次，养豆完成后将在 48 小时内由顺丰发出，请注意查收。
                </p>
                <button
                  type="button"
                  onClick={handleFinish}
                  className="mt-7 bg-ink px-8 py-3 text-sm font-medium tracking-[0.2em] text-cream transition-colors duration-300 hover:bg-ember"
                >
                  完成
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
