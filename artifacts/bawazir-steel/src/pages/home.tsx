import { useRef } from "react";
import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, MapPin, Clock, Scissors, Ruler, Waves, CircleDot, Split, RotateCw } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { categories, products, workshopServices, HOURS, img, waLink, PHONE } from "@/data/products";
import { Reveal, SectionLabel, socials, SocialCardsSection } from "@/components/site";
import { ProductCard } from "@/components/product-card";

const serviceIcons = [Scissors, Ruler, Waves, CircleDot, Split, RotateCw];

export default function Home() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const featured = ["h-beam", "steel-tube", "galvanized-coil", "press-brake"].map((s) => products.find((p) => p.slug === s)!);

  return (
    <>
      {/* HERO */}
      <section ref={heroRef} className="relative min-h-[88dvh] overflow-hidden bg-secondary text-secondary-foreground">
        <motion.img style={{ y }} src={img("hero.jpg")} alt="مستودع الكمرات الحديدية في جدة" className="absolute inset-0 h-[120%] w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-l from-secondary via-secondary/80 to-secondary/10" />
        <div className="absolute inset-0 blueprint-dark" />
        <div className="relative mx-auto flex min-h-[88dvh] max-w-7xl flex-col justify-end px-6 pb-16 pt-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <SectionLabel code="EST. 2012">شركة الصفيح المعدني لمواد البناء</SectionLabel>
          </motion.div>
          <h1 className="font-display max-w-4xl text-5xl font-bold leading-[1.1] md:text-8xl">
            {["الحديد", "بالمقاس", "الذي يحمله مشروعك."].map((w, i) => (
              <motion.span key={w} className={`inline-block ml-4 ${i === 1 ? "text-primary" : ""}`}
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.15, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>{w}</motion.span>
            ))}
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }} className="mt-6 max-w-xl text-lg leading-8 text-secondary-foreground/75">
            كمرات، تيوبات، صاج وكويلات، ومكائن تشكيل — مع ورشة قص وثني وتضليع تجهّز طلبك في جدة قبل أن يصل الموقع.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }} className="mt-10 flex flex-wrap gap-3">
            <Link href="/products" data-testid="button-hero-catalog" className="group inline-flex items-center gap-3 bg-primary px-7 py-4 font-bold text-primary-foreground">
              تصفّح الكتالوج <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
            </Link>
            <a href={waLink("السلام عليكم، أرغب في عرض سعر")} target="_blank" rel="noreferrer" data-testid="button-hero-whatsapp"
              className="inline-flex items-center gap-3 border border-secondary-foreground/30 px-7 py-4 font-bold hover:bg-secondary-foreground hover:text-secondary">
              <SiWhatsapp className="h-5 w-5" /> عرض سعر عبر واتساب
            </a>
          </motion.div>
          <div className="mt-16 grid grid-cols-2 gap-px border border-secondary-foreground/15 bg-secondary-foreground/15 md:grid-cols-4">
            {[["2012", "سنة التأسيس"], ["16", "منتجًا ومكينة"], ["6", "خدمات تشكيل"], ["12 م", "أقصى طول قص"]].map(([n, l], i) => (
              <motion.div key={l} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 + i * 0.1 }} className="bg-secondary/80 p-5 backdrop-blur">
                <div className="font-num text-3xl font-semibold text-primary">{n}</div>
                <div className="mt-1 text-sm text-secondary-foreground/60">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="overflow-hidden border-y border-border bg-primary py-3 text-primary-foreground">
        <div className="marquee flex w-max gap-10 whitespace-nowrap font-display text-lg">
          {[...Array(2)].flatMap((_, k) => ["I-BEAM", "كمرات", "H-BEAM", "تيوبات", "GI COIL", "صاج مجلفن", "PPGI", "شينكو", "UPN", "زوايا"].map((t) => <span key={k + t} className="flex items-center gap-10">{t}<span className="h-2 w-2 bg-primary-foreground/60" /></span>))}
        </div>
      </div>

      {/* CATEGORIES */}
      <section className="blueprint py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <SectionLabel code="01">أقسام الكتالوج</SectionLabel>
              <h2 className="font-display text-3xl md:text-5xl font-bold max-w-2xl">ستة أقسام. كل مقاس موثّق.</h2>
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 font-bold text-primary" data-testid="link-all-products">كل المنتجات <ArrowLeft className="h-4 w-4" /></Link>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-6 md:grid-rows-2">
            {categories.map((c, i) => {
              const span = ["md:col-span-3 md:row-span-2", "md:col-span-3", "md:col-span-2", "md:col-span-1", "md:col-span-3", "md:col-span-3"][i];
              return (
                <Reveal key={c.id} delay={i * 0.06} className={`${i === 4 || i === 5 ? "" : ""} ${span}`}>
                  <Link href={`/products?cat=${c.id}`} data-testid={`card-category-${c.id}`}
                    className={`group relative block h-full overflow-hidden bg-secondary text-secondary-foreground ${i === 0 ? "min-h-[420px]" : "min-h-[200px]"}`}>
                    <img src={img(c.image)} alt={c.name} className="absolute inset-0 h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-105 group-hover:opacity-75" />
                    <div className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/40 to-transparent" />
                    <div className="relative flex h-full flex-col justify-between p-6">
                      <span className="font-num text-xs tracking-widest text-primary">{c.code} · {c.en}</span>
                      <div>
                        <h3 className={`font-display font-bold ${i === 0 ? "text-3xl" : "text-xl"}`}>{c.name}</h3>
                        {(i === 0 || i > 3) && <p className="mt-2 max-w-sm text-sm text-secondary-foreground/70">{c.blurb}</p>}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* WORKSHOP */}
      <section className="relative bg-secondary text-secondary-foreground py-24 overflow-hidden">
        <div className="absolute inset-0 blueprint-dark" />
        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 items-center">
          <Reveal>
            <SectionLabel code="02">ورشة التشكيل</SectionLabel>
            <h2 className="font-display text-3xl md:text-5xl font-bold leading-tight">نستلم المخطط.<br /><span className="text-primary">نسلّم القطعة.</span></h2>
            <p className="mt-6 max-w-lg leading-8 text-secondary-foreground/70">ورشتنا في جدة تجهّز الحديد قبل الشحن: قص بالمقاس، ثني CNC، تضليع وتخريم وتشريح ولف — حتى يصل الموقع جاهزًا للتركيب.</p>
            <div className="mt-10 grid grid-cols-2 gap-px bg-secondary-foreground/10 sm:grid-cols-3">
              {workshopServices.map((s, i) => {
                const Icon = serviceIcons[i];
                return (
                  <motion.div key={s.name} whileHover={{ y: -4 }} className="bg-secondary p-5 group" data-testid={`card-service-${i}`}>
                    <Icon className="h-6 w-6 text-primary" />
                    <div className="font-display mt-4 text-xl font-bold">{s.name}</div>
                    <div className="font-num text-[10px] tracking-widest text-secondary-foreground/40">{s.en.toUpperCase()}</div>
                    <p className="mt-2 text-xs leading-5 text-secondary-foreground/60">{s.desc}</p>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <img src={img("workshop.jpg")} alt="ورشة باوزير للحديد" className="aspect-[4/5] w-full object-cover" />
            <div className="absolute -bottom-6 -right-6 bg-primary p-6 text-primary-foreground max-w-[220px]">
              <div className="font-num text-4xl font-semibold">±0.1</div>
              <div className="text-sm mt-1">مم دقة الثني على مكائن CNC</div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FEATURED */}
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal className="mb-12">
            <SectionLabel code="03">الأكثر طلبًا</SectionLabel>
            <h2 className="font-display text-3xl md:text-5xl font-bold">ما يطلبه المقاولون هذا الأسبوع.</h2>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => <ProductCard key={p.slug} p={p} i={i} />)}
          </div>
        </div>
      </section>

      {/* WHY / PROCESS */}
      <section className="border-y border-border bg-card py-24">
        <div className="mx-auto max-w-7xl px-6 grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <SectionLabel code="04">كيف نعمل</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-snug">من رسالة واتساب إلى شاحنة في موقعك.</h2>
          </Reveal>
          <div className="lg:col-span-8 grid gap-px bg-border sm:grid-cols-2">
            {[["أرسل المقاسات", "اكتب المنتج والمقاس والكمية، أو أرفق المخطط مباشرة عبر واتساب."], ["عرض سعر خلال ساعات", "نرد بعرض مفصّل يشمل الوزن والمواصفة وتكلفة التشكيل."], ["تجهيز في الورشة", "قص وثني وتخريم حسب الطلب مع فحص المقاسات قبل التحميل."], ["توصيل داخل جدة وخارجها", "شحن منظم للمواقع والمصانع مع شهادات المطابقة."]].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="bg-card p-8">
                <div className="font-num text-5xl font-semibold text-primary/25">0{i + 1}</div>
                <div className="font-display mt-3 text-xl font-bold">{t}</div>
                <p className="mt-2 text-sm leading-7 text-muted-foreground">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION & HOURS */}
      <section className="py-24 blueprint">
        <div className="mx-auto max-w-7xl px-6 grid gap-6 lg:grid-cols-3">
          <Reveal className="lg:col-span-2 relative overflow-hidden bg-secondary text-secondary-foreground p-10 min-h-[340px]">
            <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 400 200" preserveAspectRatio="none">
              {[...Array(12)].map((_, i) => <path key={i} d={`M0 ${20 + i * 15} Q 200 ${i * 18} 400 ${30 + i * 14}`} stroke="currentColor" fill="none" strokeWidth=".5" />)}
            </svg>
            <div className="relative">
              <SectionLabel code="21.54°N">الموقع</SectionLabel>
              <h3 className="font-display text-3xl md:text-4xl font-bold">جدة، حي الأمير عبدالمجيد</h3>
              <p className="mt-4 max-w-md text-secondary-foreground/70 leading-7">قريبون من الطرق الصناعية الرئيسية لتحميل سريع إلى مواقع المشاريع في جدة ومكة والمنطقة الغربية.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="https://maps.google.com/?q=حي+الأمير+عبدالمجيد+جدة" target="_blank" rel="noreferrer" data-testid="link-map" className="inline-flex items-center gap-2 bg-primary px-5 py-3 font-bold text-primary-foreground"><MapPin className="h-4 w-4" /> افتح الخريطة</a>
                <a href={`tel:${PHONE}`} className="inline-flex items-center gap-2 border border-secondary-foreground/30 px-5 py-3 font-num">{PHONE}</a>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.1} className="border border-border bg-card p-8">
            <Clock className="h-6 w-6 text-primary" />
            <h3 className="font-display mt-4 text-2xl font-bold">ساعات العمل</h3>
            <div className="mt-6 space-y-4">
              {HOURS.map((h) => (
                <div key={h.day} className="flex items-center justify-between border-b border-border pb-4 last:border-0">
                  <span className="font-semibold">{h.day}</span>
                  <span className={`text-sm ${h.open ? "text-foreground" : "text-primary font-bold"}`}>{h.time}</span>
                </div>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {socials.map(({ name, href, Icon }) => (
                <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} className="grid h-10 w-10 place-items-center border border-border hover:bg-secondary hover:text-secondary-foreground transition-colors"><Icon className="h-4 w-4" /></a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SOCIAL CHANNELS */}
      <SocialCardsSection code="05" />

      {/* CTA */}
      <section className="bg-primary text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6 py-20 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <Reveal>
            <h2 className="font-display text-3xl md:text-5xl font-bold max-w-2xl leading-tight">عندك جدول كميات؟ أرسله الآن.</h2>
            <p className="mt-3 text-primary-foreground/80">نرد على طلبات عروض الأسعار خلال ساعات العمل.</p>
          </Reveal>
          <a href={waLink("السلام عليكم، لدي جدول كميات وأرغب في عرض سعر")} target="_blank" rel="noreferrer" data-testid="button-cta-whatsapp"
            className="inline-flex items-center gap-3 bg-secondary px-8 py-5 font-bold text-secondary-foreground transition-transform hover:-translate-y-1 shrink-0">
            <SiWhatsapp className="h-5 w-5" /> أرسل عبر واتساب
          </a>
        </div>
      </section>
    </>
  );
}
