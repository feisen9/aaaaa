import { useCallback, useEffect, useState } from "react";
import { StoreProvider, useStore } from "./context/StoreContext";
import { PRODUCTS } from "./data/products";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Shop from "./components/Shop";
import ProductModal from "./components/ProductModal";
import CartDrawer from "./components/CartDrawer";
import CheckoutModal from "./components/CheckoutModal";
import BrewGuide from "./components/BrewGuide";
import Footer from "./components/Footer";
import Toasts from "./components/Toasts";

function Storefront() {
  const { count } = useStore();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const activeProduct = PRODUCTS.find((p) => p.id === activeId) ?? null;

  // 购物车抽屉打开时锁定滚动
  useEffect(() => {
    if (cartOpen) {
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = "";
      };
    }
  }, [cartOpen]);

  // Esc 关闭购物车
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const openProduct = useCallback((id: string) => setActiveId(id), []);

  return (
    <div className="noise min-h-screen">
      <Header onCartOpen={() => setCartOpen(true)} />

      <main>
        <Hero onOpenProduct={openProduct} />
        <Marquee />
        <Shop onOpenProduct={openProduct} />
        <BrewGuide />
      </main>

      <Footer />

      {/* 弹层 */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveId(null)}
        onGoCart={() => setCartOpen(true)}
      />
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCheckout={() => {
          setCartOpen(false);
          setCheckoutOpen(true);
        }}
      />
      <CheckoutModal open={checkoutOpen} onClose={() => setCheckoutOpen(false)} />
      <Toasts />

      {/* 悬浮回顶部（滚动后出现） */}
      <FloatingTop />
      <span className="sr-only">当前购物车共 {count} 件商品</span>
    </div>
  );
}

function FloatingTop() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 640);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      aria-label="回到顶部"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className={`fixed bottom-6 right-5 z-40 grid h-11 w-11 place-items-center border border-ink bg-cream text-ink shadow-card transition-all duration-500 hover:-translate-y-1 hover:bg-ink hover:text-cream ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      }`}
    >
      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" />
      </svg>
    </button>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <Storefront />
    </StoreProvider>
  );
}
