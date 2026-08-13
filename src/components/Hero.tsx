import { HERO_IMAGE, PRODUCTS } from "../data/products";
import Reveal from "./Reveal";

function SteamCup() {
  return (
    <svg viewBox="0 0 40 40" className="h-8 w-8 text-ember" aria-hidden="true">
      <g className="steam" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round">
        <path d="M15 14c-1.5-2.5 1.5-3.5 0-6" />
        <path d="M21 14c-1.5-2.5 1.5-3.5 0-6" />
        <path d="M27 14c-1.5-2.5 1.5-3.5 0-6" />
      </g>
      <path
        d="M10 18h20v6a9 9 0 0 1-9 9h-2a9 9 0 0 1-9-9v-6Z"
        fill="none"
        stroke="var(--color-ink)"
        strokeWidth="2"
      />
      <path d="M30 20h2.5a3.5 3.5 0 0 1 0 7H29" fill="none" stroke="var(--color-ink)" strokeWidth="2" />
    </svg>
  );
}

function RotatingStamp() {
  return (
    <div className="spin-slow absolute -right-5 -top-7 h-28 w-28 sm:-right-8 sm:h-32 sm:w-32">
      <svg viewBox="0 0 120 120" className="h-full w-full">
        <defs>
          <path id="stamp-circ" d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0" />
        </defs>
        <circle cx="60" cy="60" r="58" fill="var(--color-gold)" />
        <circle cx="60" cy="60" r="45" fill="none" stroke="var(--color-espresso)" strokeWidth="0.8" strokeDasharray="2 3" />
        <text fontSize="10.2" fontWeight="600" letterSpacing="2.6" fill="var(--color-espresso)">
          <textPath href="#stamp-circ">FRESHLY ROASTED · SMALL BATCH · 拾屿烘焙 ·</textPath>
        </text>
        <ellipse cx="60" cy="60" rx="7.5" ry="10.5" fill="var(--color-espresso)" transform="rotate(24 60 60)" />
        <path d="M56 51.5c3.8 4.7 3.8 12.3 0 17" stroke="var(--color-gold)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      </svg>
    </div>
  );
}

interface HeroProps {
  onOpenProduct: (id: string) => void;
}

export default function Hero({ onOpenProduct }: HeroProps) {
  const featured = PRODUCTS[0];

  return (
    <section id="top" className="relative overflow-hidden">
      {/* 背景大字 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-8 left-0 select-none font-display text-[26vw] font-black italic leading-none text-transparent lg:text-[15rem]"
        style={{ WebkitTextStroke: "1px rgba(39,23,12,0.09)" }}
      >
        Roastery
      </div>

      <div className="wrap relative grid items-center gap-12 pb-20 pt-12 lg:grid-cols-12 lg:gap-8 lg:pb-28 lg:pt-20">
        {/* 左：文案 */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex items-center gap-3">
              <SteamCup />
              <p className="kicker text-ember">Batch No.47 · 本周三 新鲜出炉</p>
              <span className="hidden h-px flex-1 bg-line sm:block" />
            </div>
          </Reveal>

          <Reveal delay={90}>
            <h1 className="mt-6 font-display text-[2.6rem] font-black leading-[1.12] tracking-tight sm:text-6xl xl:text-[4.4rem]">
              每一杯好咖啡，
              <br />
              都从
              <em className="relative mx-1 inline-block font-display italic text-ember">
                新鲜烘焙
                <svg viewBox="0 0 220 12" className="absolute -bottom-1 left-0 w-full" aria-hidden="true">
                  <path d="M3 9c40-6 140-6 214-3" stroke="var(--color-gold)" strokeWidth="4" fill="none" strokeLinecap="round" />
                </svg>
              </em>
              开始。
            </h1>
          </Reveal>

          <Reveal delay={180}>
            <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-cocoa">
              我们每周一凌晨生豆到港，周三小批量烘焙，养豆 4–7 天后风味进入巅峰。
              从埃塞俄比亚的花果香，到云南山谷的朗姆酒甜——六种豆子，六种产地性格，
              都在这一页豆单里。
            </p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#beans"
                className="group inline-flex items-center gap-2.5 bg-ink px-6 py-3.5 text-sm font-medium tracking-wide text-cream transition-colors duration-300 hover:bg-ember"
              >
                浏览豆单
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 2v11M3.5 8.5 8 13l4.5-4.5" />
                </svg>
              </a>
              <a href="#brew" className="link-line inline-flex items-center gap-1.5 py-3 text-sm font-medium text-cocoa transition-colors hover:text-ink">
                查看冲煮参数
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                </svg>
              </a>
            </div>
          </Reveal>

          <Reveal delay={340}>
            <dl className="mt-12 grid max-w-xl grid-cols-3 gap-6">
              {[
                { num: "每周三", label: "固定烘焙日" },
                { num: "4–7 天", label: "建议养豆期" },
                { num: "48h", label: "下单后发货" },
              ].map((s) => (
                <div key={s.label} className="border-t-2 border-ink pt-3">
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-xl font-bold sm:text-2xl">{s.num}</dd>
                  <dd className="mt-1 text-xs tracking-wide text-fade">{s.label}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* 右：主视觉 */}
        <div className="relative lg:col-span-5">
          <Reveal delay={160}>
            <div className="group relative ml-4 mr-6 mt-4 sm:mr-10">
              <RotatingStamp />
              <div className="rotate-2 border border-line bg-cream p-3 shadow-press transition-transform duration-500 ease-out group-hover:rotate-0">
                <div className="overflow-hidden">
                  <img
                    src={HERO_IMAGE}
                    alt="深色木桌上的手冲咖啡、咖啡豆与黄铜咖啡勺"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    loading="eager"
                  />
                </div>
                <p className="flex items-center justify-between px-1 pb-0.5 pt-2.5 text-[11px] tracking-[0.2em] text-fade">
                  <span>烘焙室 · 周三 09:40</span>
                  <span className="font-display italic">EST. 2019</span>
                </p>
              </div>

              {/* 本周主推浮卡 */}
              <button
                type="button"
                onClick={() => onOpenProduct(featured.id)}
                className="group/card absolute -bottom-7 -left-4 flex w-60 items-center gap-3 border border-line bg-espresso p-3 text-left text-cream shadow-press transition-all duration-300 hover:-translate-y-1 sm:-left-8"
              >
                <img
                  src={featured.image}
                  alt={featured.name}
                  className="h-14 w-14 shrink-0 border border-milk/15 object-cover"
                  loading="lazy"
                />
                <span className="min-w-0">
                  <span className="block text-[10px] tracking-[0.24em] text-gold">本周主推</span>
                  <span className="mt-0.5 block truncate font-display text-sm font-semibold">
                    耶加雪菲 G1
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-xs text-milk/70">
                    ¥{featured.price}
                    <svg viewBox="0 0 16 16" className="h-3 w-3 translate-x-0 transition-transform duration-300 group-hover/card:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M3 8h10M8.5 3.5 13 8l-4.5 4.5" />
                    </svg>
                  </span>
                </span>
              </button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
