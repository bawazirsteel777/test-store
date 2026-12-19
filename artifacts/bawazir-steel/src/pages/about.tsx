import { Link } from "wouter";
import { ArrowLeft, Award, Ruler, Truck, FileCheck } from "lucide-react";
import { img, products, workshopServices, HOURS } from "@/data/products";
import { PageHero, Reveal, SectionLabel } from "@/components/site";

export default function About() {
  const machines = products.filter((p) => p.category === "machines");
  return (
    <>
      <PageHero code="2012" title="شركة الصفيح المعدني لمواد البناء" sub="بدأنا في جدة عام 2012 كمورد للصاج والحديد التجاري، واليوم نجمع المستودع والورشة تحت سقف واحد." image={img("workshop.jpg")} />
      <section className="blueprint py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionLabel code="01">القصة</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold leading-snug">بنينا سمعتنا على شيء واحد: المقاس الذي يُكتب هو المقاس الذي يُسلَّم.</h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 space-y-5 text-lg leading-9 text-foreground/80">
            <p>تأسست باوزير للحديد — شركة الصفيح المعدني لمواد البناء — في جدة عام 2012 لخدمة المقاولين وورش الحدادة ومصانع التشكيل في المنطقة الغربية.</p>
            <p>مع نمو المشاريع، أضفنا ورشة تشكيل متكاملة تضم مكائن قص وثني وتضليع ولف، لنختصر على عملائنا خطوة الوسيط ونسلّم الحديد جاهزًا للتركيب.</p>
            <p>اليوم نورّد الكمرات والتيوبات والزوايا والصاج والكويلات، ونوفّر المكائن الصناعية نفسها التي نعمل عليها يوميًا.</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-secondary text-secondary-foreground py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><SectionLabel code="02">المكائن والخدمات</SectionLabel><h2 className="font-display text-3xl md:text-4xl font-bold mb-12">ورشة تعمل بمكائن نبيعها.</h2></Reveal>
          <div className="grid gap-5 md:grid-cols-4">
            {machines.map((m, i) => (
              <Reveal key={m.slug} delay={i * 0.08}>
                <Link href={`/products/${m.slug}`} className="group block" data-testid={`link-machine-${m.slug}`}>
                  <div className="overflow-hidden"><img src={img(m.image)} alt={m.name} className="aspect-[3/4] w-full object-cover transition-transform duration-700 group-hover:scale-105" /></div>
                  <div className="font-display mt-4 text-lg font-bold group-hover:text-primary">{m.name}</div>
                  <div className="font-num text-xs text-secondary-foreground/50">{m.grade}</div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="mt-14 grid grid-cols-2 gap-px bg-secondary-foreground/10 md:grid-cols-6">
            {workshopServices.map((s) => <div key={s.name} className="bg-secondary p-5"><div className="font-display text-xl font-bold text-primary">{s.name}</div><p className="mt-2 text-xs leading-5 text-secondary-foreground/60">{s.desc}</p></div>)}
          </div>
        </div>
      </section>
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6">
          <Reveal><SectionLabel code="03">معايير الجودة</SectionLabel><h2 className="font-display text-3xl md:text-4xl font-bold mb-12">ما نلتزم به في كل شحنة.</h2></Reveal>
          <div className="grid gap-px bg-border border border-border md:grid-cols-4">
            {[[Award, "مواصفات دولية", "ASTM و EN و DIN و JIS حسب المنتج."], [FileCheck, "شهادات المصنع", "Mill Test Certificate مرفقة مع الكمرات والكويلات."], [Ruler, "فحص المقاسات", "قياس السماكة والطول قبل التحميل."], [Truck, "تسليم منظم", "تحميل مرتب يحمي الأسطح المجلفنة والمدهونة."]].map(([Icon, t, d], i) => {
              const I = Icon as typeof Award;
              return <Reveal key={t as string} delay={i * 0.08} className="bg-card p-8"><I className="h-7 w-7 text-primary" /><div className="font-display mt-4 text-lg font-bold">{t as string}</div><p className="mt-2 text-sm leading-6 text-muted-foreground">{d as string}</p></Reveal>;
            })}
          </div>
          <div className="mt-12 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center border border-border bg-card p-8">
            <div className="flex flex-wrap gap-10">
              {HOURS.map((h) => <div key={h.day}><div className="text-sm text-muted-foreground">{h.day}</div><div className="font-display text-2xl font-bold">{h.time}</div></div>)}
            </div>
            <Link href="/contact" className="inline-flex items-center gap-2 bg-primary px-6 py-3 font-bold text-primary-foreground" data-testid="link-about-contact">تواصل معنا <ArrowLeft className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
