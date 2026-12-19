import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowUpLeft } from "lucide-react";
import { type Product, getCategory, img } from "@/data/products";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  const cat = getCategory(p.category);
  return (
    <motion.div layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.05 }}>
      <Link href={`/products/${p.slug}`} data-testid={`card-product-${p.slug}`}
        className="group block h-full border border-border bg-card transition-all hover:-translate-y-1 hover:border-foreground/40 hover:shadow-[0_20px_40px_-24px_hsl(215_32%_13%/.5)]">
        <div className="relative aspect-[4/3] overflow-hidden bg-muted">
          <img src={img(p.image)} alt={p.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
          <span className="absolute top-3 right-3 bg-secondary/90 px-2 py-1 font-num text-[10px] tracking-widest text-secondary-foreground">{cat.code}</span>
          <span className="absolute bottom-0 left-0 grid h-11 w-11 place-items-center bg-primary text-primary-foreground translate-y-full transition-transform group-hover:translate-y-0">
            <ArrowUpLeft className="h-5 w-5" />
          </span>
        </div>
        <div className="p-5">
          <div className="text-xs text-muted-foreground">{cat.name}</div>
          <h3 className="font-display mt-1 text-lg font-bold">{p.name}</h3>
          <div className="font-num text-xs text-muted-foreground mt-0.5">{p.en}</div>
          <p className="mt-3 text-sm leading-6 text-foreground/75 line-clamp-2">{p.summary}</p>
          <div className="mt-4 flex flex-wrap gap-1.5">
            <span className="border border-border px-2 py-0.5 font-num text-[11px]">{p.standard.split(" /")[0]}</span>
            <span className="border border-border px-2 py-0.5 font-num text-[11px]">{p.variants[0].size}</span>
            <span className="border border-border px-2 py-0.5 text-[11px]">{p.variants.length} مقاسات</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
