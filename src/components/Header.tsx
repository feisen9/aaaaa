import { useStore } from "../context/StoreContext";

function BeanMark() {
  return (
    <svg viewBox="0 0 44 44" className="h-9 w-9 shrink-0" aria-hidden="true">
      <circle cx="22" cy="22" r="20.5" fill="var(--color-ink)" />
      <ellipse
        cx="22"
        cy="22"
        rx="8.5"
        ry="12"
        fill="var(--color-gold)"
        transform="rotate(24 22 22)"
      />
      <path
        d="M17.6 12.5c4.4 5.4 4.4 13.6 0 19"
        stroke="var(--color-ink)"
        strokeWidth="2.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface HeaderProps {
  onCartOpen: () => void;
}

export default function Header({ onCartOpen }: HeaderProps) {
  const { count } = useStore();

  return (
    <>
      {/* 公告条 */}
      <div className="relative z-40 bg-espresso text-center text-[11px] tracking-[0.22em] text-milk/75 py-1.5 px-4">
        每周三新鲜烘焙 · 满 ¥129 顺丰包邮 · 下单后 48 小时内发货
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
        <div className="wrap flex h-16 items-center justify-between gap-4">
          {/* 品牌 */}
          <a href="#top" className="group flex items-center gap-3">
            <span className="transition-transform duration-500 group-hover:rotate-[18deg]">
              <BeanMark />
            </span>
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-wide">
                拾屿烘焙所
              </span>
              <span className="mt-1 block text-[9px] font-medium uppercase tracking-[0.34em] text-fade">
                Shiyu Roasters
              </span>
            </span>
          </a>

          {/* 导航 */}
          <nav className="hidden items-center gap-8 text-sm font-medium text-cocoa md:flex">
            <a href="#beans" className="link-line transition-colors hover:text-ink">
              豆单
            </a>
            <a href="#brew" className="link-line transition-colors hover:text-ink">
              冲煮参数
            </a>
            <a href="#about" className="link-line transition-colors hover:text-ink">
              关于我们
            </a>
          </nav>

          {/* 购物车 */}
          <button
            type="button"
            onClick={onCartOpen}
            aria-label="打开购物车"
            className="group relative flex items-center gap-2 border border-ink bg-cream px-3.5 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-cream active:translate-y-0"
          >
            <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 7h12l1.2 13H4.8L6 7Z" />
              <path d="M9 9.5V6a3 3 0 0 1 6 0v3.5" />
            </svg>
            <span className="hidden sm:inline">购物车</span>
            {count > 0 && (
              <span
                key={count}
                className="bump absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-ember text-[11px] font-bold text-cream"
              >
                {count > 99 ? "99+" : count}
              </span>
            )}
          </button>
        </div>
      </header>
    </>
  );
}
