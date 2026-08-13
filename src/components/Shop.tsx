import { useMemo, useState } from "react";
import { CATEGORY_LABELS, PRODUCTS, type Category } from "../data/products";
import ProductCard from "./ProductCard";
import Reveal from "./Reveal";

type SortKey = "rec" | "priceAsc" | "priceDesc" | "roastAsc";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "rec", label: "综合推荐" },
  { key: "priceAsc", label: "价格 低 → 高" },
  { key: "priceDesc", label: "价格 高 → 低" },
  { key: "roastAsc", label: "烘焙度 浅 → 深" },
];

interface ShopProps {
  onOpenProduct: (id: string) => void;
}

export default function Shop({ onOpenProduct }: ShopProps) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | Category>("all");
  const [sort, setSort] = useState<SortKey>("rec");

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: PRODUCTS.length };
    PRODUCTS.forEach((p) => {
      c[p.category] = (c[p.category] ?? 0) + 1;
    });
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const inCategory = category === "all" || p.category === category;
      if (!inCategory) return false;
      if (!q) return true;
      const haystack = [p.name, p.en, p.origin, p.process, ...p.notes]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
    if (sort === "priceAsc") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "priceDesc") list = [...list].sort((a, b) => b.price - a.price);
    if (sort === "roastAsc") list = [...list].sort((a, b) => a.roast - b.roast);
    return list;
  }, [query, category, sort]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setSort("rec");
  };

  return (
    <section id="beans" className="wrap scroll-mt-24 py-16 lg:py-24">
      {/* 标题行 */}
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="kicker text-ember">The Bean List</p>
            <h2 className="mt-3 font-display text-4xl font-black tracking-tight sm:text-5xl">
              豆单
              <span className="ml-3 align-top font-display text-base font-semibold text-fade">
                共 {filtered.length} 款
              </span>
            </h2>
          </div>

          {/* 搜索 */}
          <div className="relative w-full sm:w-72">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fade"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.2-3.2" />
            </svg>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索豆子、产地、风味…"
              className="w-full border border-line bg-cream py-2.5 pl-10 pr-9 text-sm outline-none transition-colors duration-300 placeholder:text-fade/70 focus:border-ink"
            />
            {query && (
              <button
                type="button"
                aria-label="清空搜索"
                onClick={() => setQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-fade transition-colors hover:text-ember"
              >
                <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <path d="m4 4 8 8M12 4l-8 8" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </Reveal>

      {/* 筛选行 */}
      <Reveal delay={90}>
        <div className="mt-8 flex flex-wrap items-center gap-2.5 border-y border-line py-4">
          {(["all", "single", "blend", "drip"] as const).map((key) => {
            const active = category === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className={`rounded-full border px-4 py-1.5 text-[13px] font-medium tracking-wide transition-all duration-300 ${
                  active
                    ? "border-ink bg-ink text-cream shadow-card"
                    : "border-line bg-cream text-cocoa hover:-translate-y-0.5 hover:border-ink hover:text-ink"
                }`}
              >
                {key === "all" ? "全部" : CATEGORY_LABELS[key]}
                <span className={`ml-1.5 text-xs ${active ? "text-gold" : "text-fade"}`}>
                  {counts[key] ?? 0}
                </span>
              </button>
            );
          })}

          <span className="mx-2 hidden h-5 w-px bg-line sm:block" />

          <div className="relative ml-auto">
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              aria-label="排序方式"
              className="cursor-pointer appearance-none border border-line bg-cream py-2 pl-4 pr-9 text-[13px] font-medium text-cocoa outline-none transition-colors hover:border-ink focus:border-ink"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
            <svg
              viewBox="0 0 16 16"
              className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-fade"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="m4 6 4 4 4-4" />
            </svg>
          </div>
        </div>
      </Reveal>

      {/* 商品网格 */}
      {filtered.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((product, i) => (
            <Reveal key={product.id} delay={(i % 3) * 90} as="article">
              <ProductCard product={product} onOpen={() => onOpenProduct(product.id)} />
            </Reveal>
          ))}
        </div>
      ) : (
        <div className="fade-swap mt-10 flex flex-col items-center border border-dashed border-line bg-cream/60 px-6 py-20 text-center">
          <svg viewBox="0 0 64 64" className="h-16 w-16 text-line" fill="none" aria-hidden="true">
            <ellipse cx="32" cy="32" rx="14" ry="20" stroke="currentColor" strokeWidth="2.5" transform="rotate(24 32 32)" />
            <path d="M25 17c7 8 7 22 0 30" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" transform="rotate(24 32 32)" />
          </svg>
          <p className="mt-5 font-display text-xl font-bold">没有找到匹配的豆子</p>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-fade">
            换个关键词试试，比如「耶加雪菲」「黑加仑」「日晒」，或者直接浏览全部豆单。
          </p>
          <button
            type="button"
            onClick={reset}
            className="mt-6 border border-ink bg-cream px-5 py-2.5 text-sm font-medium transition-colors duration-300 hover:bg-ink hover:text-cream"
          >
            重置筛选
          </button>
        </div>
      )}
    </section>
  );
}
