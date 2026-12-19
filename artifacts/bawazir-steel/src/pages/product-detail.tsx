import { useState } from "react";
import { Link, useParams } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, Check, Minus, Plus, ShieldCheck } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { products, getCategory, img, waLink } from "@/data/products";
import { Reveal, SectionLabel } from "@/components/site";
import { ProductCard } from "@/components/product-card";
import NotFound from "@/pages/not-found";

export default function ProductDetail() {
  const { slug } = useParams<{ slug: string }>();
  const p = products.find((x) => x.slug === slug);
  const [vi, setVi] = useState(0);
  const [qty, setQty] = useState(10);
  if (!p) return <NotFound />;
  const cat = getCategory(p.category);
  const v = p.variants[Math.min(vi, p.variants.length - 1)];
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).concat(products.filter((x) => x.category !== p.category)).slice(0, 4);
  const msg = `السلام عليكم، أرغب في عرض سعر:\nالمنتج: ${p.name} (${p.en})\nالمقاس: ${v.size}\nالسماكة: ${v.thickness}\nالطول: ${v.length}\nالكمية: ${qty}\nالمواصفة: ${p.standard}`;
  const rows: [string, string][] = [["المقاس", v.size], ["السماكة", v.thickness], ["الطول القياسي", v.length], ["الوزن", v.weight], ["المواصفة القياسية", p.standard], ["الرتبة", p.grade]];

  return (
    <>
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center gap-2 px-6 py-3 text-sm text-muted-foreground">
          <Link href="/products" className="hover:text-primary" data-testid="link-breadcrumb-products">المنتجات</Link>
          <ChevronLeft className="h-4 w-4" />
          <Link href={`/products?cat=${cat.id}`} className="hover:text-primary">{cat.name}</Link>
          <ChevronLeft className="h-4 w-4" />
          <span className="text-foreground">{p.name}</span>
        </div>
      </div>
      <section className="blueprint py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2">
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="relative lg:sticky lg:top-32 self-start">
            <div className="relative overflow-hidden bg-secondary">
              <img src={img(p.image)} alt={p.name} className="aspect-square w-full object-cover" data-testid="img-product" />
              <div className="absolute top-4 right-4 bg-secondary/90 px-3 py-1.5 font-num text-xs tracking-widest text-secondary-foreground">{cat.code}</div>
              <AnimatePresence mode="wait">
                <motion.div key={v.size} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="absolute bottom-0 left-0 right-0 flex items-end justify-between bg-gradient-to-t from-secondary to-transparent p-6 text-secondary-foreground">
                  <div><div className="text-xs opacity-60">المقاس المحدد</div><div className="font-num text-2xl font-semibold">{v.size}</div></div>
                  <div className="text-left"><div className="text-xs opacity-60">الوزن</div><div className="font-num text-lg text-primary">{v.weight}</div></div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="hazard h-1.5" />
          </motion.div>

          <div>
            <div className="font-num text-xs tracking-[0.2em] text-primary">{p.en.toUpperCase()}</div>
            <h1 className="font-display mt-2 text-4xl md:text-5xl font-bold" data-testid="text-product-name">{p.name}</h1>
            <p className="mt-5 leading-8 text-foreground/80">{p.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {p.highlights.map((h) => <span key={h} className="inline-flex items-center gap-1.5 bg-accent/60 px-3 py-1.5 text-sm"><Check className="h-3.5 w-3.5 text-primary" />{h}</span>)}
            </div>

            <div className="mt-8 border border-border bg-card p-6">
              <div className="mb-3 text-sm font-bold">{p.variantLabel}</div>
              <div className="flex flex-wrap gap-2">
                {p.variants.map((x, i) => (
                  <button key={x.size + x.thickness} onClick={() => setVi(i)} data-testid={`button-variant-${i}`}
                    className={`relative border px-4 py-2.5 font-num text-sm transition-colors ${i === vi ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-foreground/50"}`}>
                    {x.size}
                  </button>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-4">
                <span className="text-sm font-bold">الكمية</span>
                <div className="flex items-center border border-border">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="p-3 hover:bg-muted" data-testid="button-qty-minus" aria-label="إنقاص"><Minus className="h-4 w-4" /></button>
                  <input value={qty} onChange={(e) => setQty(Math.max(1, Number(e.target.value.replace(/\D/g, "")) || 1))} className="w-16 bg-transparent text-center font-num outline-none" data-testid="input-qty" />
                  <button onClick={() => setQty(qty + 1)} className="p-3 hover:bg-muted" data-testid="button-qty-plus" aria-label="زيادة"><Plus className="h-4 w-4" /></button>
                </div>
                <span className="text-xs text-muted-foreground">قطعة / لفة / طن</span>
              </div>
              <a href={waLink(msg)} target="_blank" rel="noreferrer" data-testid="button-quote-whatsapp"
                className="mt-6 flex w-full items-center justify-center gap-3 bg-[#1f9d55] py-4 text-lg font-bold text-white transition-transform hover:-translate-y-0.5">
                <SiWhatsapp className="h-5 w-5" /> اطلب عرض سعر عبر واتساب
              </a>
            </div>

            <div className="mt-8">
              <h2 className="font-display mb-3 text-xl font-bold">المواصفات الفنية</h2>
              <table className="w-full border border-border bg-card text-sm" data-testid="table-specs">
                <tbody>
                  {rows.map(([k, val]) => (
                    <tr key={k} className="border-b border-border last:border-0">
                      <th className="w-2/5 bg-muted/60 p-3.5 text-right font-semibold">{k}</th>
                      <td className="p-3.5"><AnimatePresence mode="wait"><motion.span key={val} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-num">{val}</motion.span></AnimatePresence></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8">
              <h2 className="font-display mb-3 text-xl font-bold">جميع المقاسات المتوفرة</h2>
              <div className="overflow-x-auto border border-border bg-card">
                <table className="w-full text-sm">
                  <thead className="bg-secondary text-secondary-foreground"><tr>{["المقاس", "السماكة", "الطول", "الوزن"].map((h) => <th key={h} className="p-3 text-right font-semibold">{h}</th>)}</tr></thead>
                  <tbody>
                    {p.variants.map((x, i) => (
                      <tr key={i} onClick={() => setVi(i)} className={`cursor-pointer border-t border-border font-num transition-colors ${i === vi ? "bg-primary/10" : "hover:bg-muted/50"}`}>
                        <td className="p-3">{x.size}</td><td className="p-3">{x.thickness}</td><td className="p-3">{x.length}</td><td className="p-3">{x.weight}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8">
              <h2 className="font-display mb-3 text-xl font-bold">الاستخدامات الصناعية</h2>
              <div className="grid grid-cols-2 gap-px bg-border border border-border">
                {p.applications.map((a, i) => <div key={a} className="bg-card p-4"><span className="font-num text-xs text-primary">0{i + 1}</span><div className="font-semibold mt-1">{a}</div></div>)}
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground"><ShieldCheck className="h-4 w-4 text-primary" /> شهادات المصنع ومطابقة المواصفة متاحة عند الطلب.</div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-10"><SectionLabel code="REL">منتجات ذات صلة</SectionLabel><h2 className="font-display text-3xl font-bold">قد تحتاج أيضًا</h2></Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((r, i) => <ProductCard key={r.slug} p={r} i={i} />)}</div>
        </div>
      </section>
    </>
  );
}
