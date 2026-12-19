import { useMemo, useState } from "react";
import { useSearch } from "wouter";
import { AnimatePresence } from "framer-motion";
import { Search, X, PackageSearch } from "lucide-react";
import { categories, products, img, waLink, type CategoryId } from "@/data/products";
import { PageHero } from "@/components/site";
import { ProductCard } from "@/components/product-card";

const norm = (s: string) => s.toLowerCase().replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

export default function Products() {
  const search = useSearch();
  const initial = new URLSearchParams(search).get("cat") as CategoryId | null;
  const [cat, setCat] = useState<CategoryId | "all">(initial && categories.some((c) => c.id === initial) ? initial : "all");
  const [q, setQ] = useState("");

  const list = useMemo(() => {
    const nq = norm(q.trim());
    return products.filter((p) => (cat === "all" || p.category === cat) &&
      (!nq || norm([p.name, p.en, p.summary, p.standard, ...p.applications, ...p.variants.map((v) => v.size)].join(" ")).includes(nq)));
  }, [cat, q]);

  return (
    <>
      <PageHero code="CAT" title="كتالوج المنتجات" sub="ابحث بالاسم أو المقاس أو المواصفة — كل منتج بجدول مواصفات كامل وزر عرض سعر مباشر." image={img("coil-galv.jpg")} />
      <section className="blueprint min-h-[60vh] py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="sticky top-[73px] md:top-[109px] z-30 -mx-6 mb-8 bg-background/90 px-6 py-4 backdrop-blur border-b border-border">
            <div className="relative">
              <Search className="absolute right-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
              <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث: كمرة، IPE 200، مجلفن، 40×40..." data-testid="input-search"
                className="w-full border border-input bg-card py-4 pr-12 pl-12 text-base outline-none focus:border-primary" />
              {q && <button onClick={() => setQ("")} className="absolute left-4 top-1/2 -translate-y-1/2" data-testid="button-clear-search" aria-label="مسح"><X className="h-5 w-5" /></button>}
            </div>
            <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
              {[{ id: "all" as const, name: "الكل" }, ...categories].map((c) => {
                const count = c.id === "all" ? products.length : products.filter((p) => p.category === c.id).length;
                return (
                  <button key={c.id} onClick={() => setCat(c.id)} data-testid={`button-filter-${c.id}`}
                    className={`shrink-0 border px-4 py-2 text-sm font-semibold transition-colors ${cat === c.id ? "border-secondary bg-secondary text-secondary-foreground" : "border-border bg-card hover:border-foreground/40"}`}>
                    {c.name} <span className="font-num text-xs opacity-60">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="mb-6 text-sm text-muted-foreground" data-testid="text-result-count"><span className="font-num">{list.length}</span> منتج</div>
          {list.length === 0 ? (
            <div className="border border-dashed border-border bg-card py-20 text-center">
              <PackageSearch className="mx-auto h-12 w-12 text-primary" />
              <h3 className="font-display mt-4 text-2xl font-bold">لم نجد هذا المقاس في الكتالوج</h3>
              <p className="mt-2 text-muted-foreground">نوفّر مقاسات خاصة عند الطلب — أرسل لنا ما تبحث عنه.</p>
              <div className="mt-6 flex justify-center gap-3">
                <button onClick={() => { setQ(""); setCat("all"); }} className="border border-border px-5 py-3 font-semibold" data-testid="button-reset">إعادة الضبط</button>
                <a href={waLink(`السلام عليكم، أبحث عن: ${q}`)} target="_blank" rel="noreferrer" className="bg-primary px-5 py-3 font-bold text-primary-foreground">اسأل عبر واتساب</a>
              </div>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
