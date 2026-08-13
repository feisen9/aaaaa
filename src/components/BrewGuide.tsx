import { useState } from "react";
import Reveal from "./Reveal";

interface BrewMethod {
  key: string;
  label: string;
  en: string;
  params: { label: string; value: string; unit: string }[];
  steps: { time: string; text: string }[];
}

const METHODS: BrewMethod[] = [
  {
    key: "v60",
    label: "手冲 V60",
    en: "POUR OVER",
    params: [
      { label: "粉量", value: "15", unit: "g" },
      { label: "水量", value: "225", unit: "g" },
      { label: "水温", value: "92", unit: "°C" },
      { label: "时间", value: "2:00", unit: "min" },
    ],
    steps: [
      { time: "0:00", text: "闷蒸：中心注水 30g，静待咖啡粉鼓起" },
      { time: "0:45", text: "第一次注水：由内向外画圈至 120g" },
      { time: "1:15", text: "第二次注水：平稳注至 225g" },
      { time: "2:00", text: "滴滤完成，移开滤杯，摇匀享用" },
    ],
  },
  {
    key: "press",
    label: "法压壶",
    en: "FRENCH PRESS",
    params: [
      { label: "粉量", value: "20", unit: "g" },
      { label: "水量", value: "320", unit: "g" },
      { label: "水温", value: "94", unit: "°C" },
      { label: "时间", value: "4:00", unit: "min" },
    ],
    steps: [
      { time: "0:00", text: "一次性注入全部热水，轻搅三圈" },
      { time: "1:00", text: "捞去表面浮沫与粗粉，盖上壶盖" },
      { time: "3:30", text: "静置结束，缓慢匀速下压滤网" },
      { time: "4:00", text: "压至距底部 1cm 停止，立即倒出" },
    ],
  },
  {
    key: "espresso",
    label: "意式浓缩",
    en: "ESPRESSO",
    params: [
      { label: "粉量", value: "18", unit: "g" },
      { label: "液量", value: "36", unit: "g" },
      { label: "水温", value: "93", unit: "°C" },
      { label: "时间", value: "27", unit: "s" },
    ],
    steps: [
      { time: "0:00", text: "极细研磨，布粉填压保持水平" },
      { time: "0:05", text: "9 bar 压力启动，观察老鼠尾巴状流速" },
      { time: "0:25", text: "萃得 36g 浓缩液，油脂呈金棕色" },
      { time: "0:27", text: "停止萃取，30 秒内饮用最佳" },
    ],
  },
];

export default function BrewGuide() {
  const [active, setActive] = useState("v60");
  const method = METHODS.find((m) => m.key === active) ?? METHODS[0];

  return (
    <section id="brew" className="relative scroll-mt-16 overflow-hidden bg-espresso text-milk">
      {/* 背景装饰 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-6 right-0 select-none font-display text-[20vw] font-black italic leading-none text-transparent lg:text-[11rem]"
        style={{ WebkitTextStroke: "1px rgba(247,236,217,0.07)" }}
      >
        Brew
      </div>

      <div className="wrap relative py-16 lg:py-24">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker text-gold">Brew Guide</p>
              <h2 className="mt-3 font-display text-4xl font-black tracking-tight sm:text-5xl">
                冲煮参数表
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-milk/60">
                好豆子值得被正确对待。这是烘焙师反复杯测后写下的建议参数，
                以此为起点，再按你的口味微调。
              </p>
            </div>
          </div>
        </Reveal>

        {/* 方法切换 */}
        <Reveal delay={100}>
          <div className="mt-9 flex flex-wrap gap-2.5">
            {METHODS.map((m) => (
              <button
                key={m.key}
                type="button"
                onClick={() => setActive(m.key)}
                className={`border px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 ${
                  active === m.key
                    ? "border-gold bg-gold text-espresso shadow-card"
                    : "border-milk/25 text-milk/75 hover:-translate-y-0.5 hover:border-gold hover:text-gold"
                }`}
              >
                {m.label}
                <span className="ml-2 hidden text-[10px] tracking-[0.2em] opacity-70 sm:inline">{m.en}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div key={method.key} className="fade-swap mt-9 grid gap-8 lg:grid-cols-12">
          {/* 参数 + 步骤 */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-2 gap-px border border-milk/15 bg-milk/15 sm:grid-cols-4">
              {method.params.map((p) => (
                <div key={p.label} className="bg-espresso px-4 py-5 text-center transition-colors duration-300 hover:bg-mocha">
                  <p className="text-[11px] tracking-[0.24em] text-milk/50">{p.label}</p>
                  <p className="mt-2 font-display text-3xl font-black text-gold">
                    {p.value}
                    <span className="ml-1 text-sm font-semibold text-milk/60">{p.unit}</span>
                  </p>
                </div>
              ))}
            </div>

            <ol className="mt-6 space-y-0">
              {method.steps.map((s, i) => (
                <li key={s.time} className="group flex gap-4">
                  <div className="flex flex-col items-center">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-gold/50 font-display text-xs font-bold text-gold transition-all duration-300 group-hover:bg-gold group-hover:text-espresso">
                      {i + 1}
                    </span>
                    {i < method.steps.length - 1 && (
                      <span className="my-1 w-px flex-1 bg-milk/15" />
                    )}
                  </div>
                  <div className="pb-6">
                    <p className="font-display text-sm font-bold tracking-[0.14em] text-gold/90">{s.time}</p>
                    <p className="mt-1 text-sm leading-relaxed text-milk/75">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* 烘焙师的话 */}
          <div className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between border border-milk/15 bg-mocha/70 p-7">
              <div>
                <svg viewBox="0 0 32 24" className="h-6 w-8 text-gold" fill="currentColor" aria-hidden="true">
                  <path d="M14 0C6 3 2 9 2 16c0 5 3 8 7 8 3.5 0 6-2.5 6-6 0-3.4-2.4-5.8-5.7-5.8-.6 0-1.3.1-1.6.2C8.4 9.4 11 4.8 15.4 2.6L14 0Zm16 0c-8 3-12 9-12 16 0 5 3 8 7 8 3.5 0 6-2.5 6-6 0-3.4-2.4-5.8-5.7-5.8-.6 0-1.3.1-1.6.2.7-3 3.3-7.6 7.7-9.8L30 0Z" />
                </svg>
                <p className="mt-5 font-display text-xl font-bold leading-relaxed text-milk">
                  参数是地图，不是法律。
                  <span className="text-milk/70">
                    觉得太苦就调粗一点、降温两度；觉得太酸就调细一点、多闷蒸十秒。
                    你的舌头，才是最终的裁判。
                  </span>
                </p>
              </div>
              <div className="mt-8 flex items-center gap-3 border-t border-milk/15 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-display text-sm font-black text-espresso">
                  林
                </span>
                <div>
                  <p className="text-sm font-bold">林一苇</p>
                  <p className="text-[11px] tracking-[0.2em] text-milk/50">主烘焙师 · Q-Grader</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
