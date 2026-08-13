import { useState } from "react";
import Reveal from "./Reveal";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const subscribe = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
  };

  return (
    <footer id="about" className="scroll-mt-16 border-t border-gold/15 bg-mocha text-milk">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 lg:py-20">
        {/* 品牌 */}
        <Reveal className="md:col-span-5">
          <div className="flex items-center gap-3">
            <svg viewBox="0 0 44 44" className="h-10 w-10" aria-hidden="true">
              <circle cx="22" cy="22" r="20.5" fill="var(--color-gold)" />
              <ellipse cx="22" cy="22" rx="8.5" ry="12" fill="var(--color-mocha)" transform="rotate(24 22 22)" />
              <path d="M17.6 12.5c4.4 5.4 4.4 13.6 0 19" stroke="var(--color-gold)" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            </svg>
            <div className="leading-none">
              <p className="font-display text-xl font-bold">拾屿烘焙所</p>
              <p className="mt-1 text-[9px] uppercase tracking-[0.34em] text-milk/45">Shiyu Roasters · Est. 2019</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-milk/60">
            一间藏在老居民楼底层的小烘焙所。我们相信咖啡不需要宏大叙事——
            新鲜生豆、小批量慢烘、如实标注的产地与处理法，剩下的一切交给你的杯子。
          </p>
          <div className="mt-6 space-y-1.5 text-sm text-milk/60">
            <p className="flex items-center gap-2.5">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="8" cy="8" r="6.5" /><path d="M8 4.5V8l2.5 1.5" /></svg>
              周二至周日 10:00 – 19:00（周一烘豆，闭店）
            </p>
            <p className="flex items-center gap-2.5">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 text-gold" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 14s5-4.6 5-8A5 5 0 0 0 3 6c0 3.4 5 8 5 8Z" /><circle cx="8" cy="6" r="1.8" /></svg>
              厦门市思明区华新路 27 号 1F
            </p>
          </div>
        </Reveal>

        {/* 链接 */}
        <Reveal delay={100} className="md:col-span-2">
          <p className="kicker text-gold/80">店内导航</p>
          <ul className="mt-4 space-y-2.5 text-sm text-milk/65">
            {[
              { href: "#beans", label: "当季豆单" },
              { href: "#brew", label: "冲煮参数" },
              { href: "#top", label: "回到顶部" },
            ].map((l) => (
              <li key={l.href + l.label}>
                <a href={l.href} className="link-line transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        {/* 订阅 */}
        <Reveal delay={180} className="md:col-span-5">
          <p className="kicker text-gold/80">烘焙日历订阅</p>
          <p className="mt-4 text-sm leading-relaxed text-milk/60">
            每周三开烘前，我们会把本周批次、杯测笔记和限量豆预告写成一封短信。
          </p>
          {state === "done" ? (
            <div className="fade-swap mt-5 flex items-center gap-2.5 border border-leaf/50 bg-leaf/15 px-4 py-3 text-sm text-milk">
              <svg viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-leaf" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 8.5 3.5 3.5L13 5" /></svg>
              订阅成功！下周三的烘焙日历将准时送达你的邮箱。
            </div>
          ) : (
            <div className="mt-5">
              <div className="flex border border-milk/25 bg-espresso/60 focus-within:border-gold">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setState("idle");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && subscribe()}
                  placeholder="you@example.com"
                  aria-label="订阅邮箱"
                  className="w-full bg-transparent px-4 py-3 text-sm text-milk outline-none placeholder:text-milk/35"
                />
                <button
                  type="button"
                  onClick={subscribe}
                  className="shrink-0 bg-gold px-5 text-sm font-bold text-espresso transition-colors duration-300 hover:bg-milk"
                >
                  订阅
                </button>
              </div>
              {state === "error" && (
                <p className="fade-swap mt-2 text-[11px] text-ember">邮箱格式看起来不太对，请再检查一下。</p>
              )}
            </div>
          )}
        </Reveal>
      </div>

      <div className="border-t border-milk/10">
        <div className="wrap flex flex-col items-center justify-between gap-2 py-5 text-[11px] tracking-wide text-milk/40 sm:flex-row">
          <p>© 2026 拾屿烘焙所 SHIYU ROASTERS</p>
          <p>本页面为前端演示，商品与订单均为模拟数据</p>
        </div>
      </div>
    </footer>
  );
}
