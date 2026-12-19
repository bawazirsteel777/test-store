import { useState } from "react";
import { Phone, Mail, MapPin, Clock, Plus, Trash2 } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import { products, img, waLink, PHONE, EMAIL, HOURS } from "@/data/products";
import { PageHero, Reveal, socials, SocialCardsSection } from "@/components/site";

type Line = { slug: string; variant: number; qty: string };

export default function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [city, setCity] = useState("جدة");
  const [notes, setNotes] = useState("");
  const [lines, setLines] = useState<Line[]>([{ slug: products[0].slug, variant: 0, qty: "10" }]);
  const update = (i: number, patch: Partial<Line>) => setLines(lines.map((l, j) => (j === i ? { ...l, ...patch } : l)));

  const message = [
    "السلام عليكم، طلب عرض سعر من موقع باوزير للحديد",
    name && `الاسم: ${name}`, company && `الجهة: ${company}`, city && `مدينة التسليم: ${city}`, "",
    ...lines.map((l, i) => { const p = products.find((x) => x.slug === l.slug)!; const v = p.variants[l.variant] ?? p.variants[0]; return `${i + 1}. ${p.name} — ${v.size} / ${v.thickness} — الكمية: ${l.qty || "1"}`; }),
    notes && `\nملاحظات: ${notes}`,
  ].filter((x): x is string => typeof x === "string").join("\n");

  const field = "w-full border border-input bg-background px-4 py-3 outline-none focus:border-primary";

  return (
    <>
      <PageHero code="CONTACT" title="تواصل مباشر. رد سريع." sub="ابنِ طلبك أدناه وسيصلنا جاهزًا على واتساب — أو اتصل بنا خلال ساعات العمل." image={img("corrugated.jpg")} />
      <section className="blueprint py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            {[
              { Icon: SiWhatsapp, label: "واتساب", value: "966566530299+", href: waLink(), id: "whatsapp" },
              { Icon: Phone, label: "الهاتف", value: PHONE, href: `tel:${PHONE}`, id: "phone" },
              { Icon: Mail, label: "البريد", value: EMAIL, href: `mailto:${EMAIL}`, id: "email" },
              { Icon: MapPin, label: "الموقع", value: "جدة، حي الأمير عبدالمجيد", href: "https://maps.google.com/?q=حي+الأمير+عبدالمجيد+جدة", id: "map" },
            ].map(({ Icon, label, value, href, id }, i) => (
              <Reveal key={id} delay={i * 0.06}>
                <a href={href} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" data-testid={`link-contact-${id}`}
                  className="group flex items-center gap-4 border border-border bg-card p-5 transition-colors hover:border-primary">
                  <span className="grid h-12 w-12 place-items-center bg-secondary text-secondary-foreground group-hover:bg-primary transition-colors"><Icon className="h-5 w-5" /></span>
                  <span><span className="block text-xs text-muted-foreground">{label}</span><span className={`font-bold ${id !== "map" ? "font-num" : ""}`}>{value}</span></span>
                </a>
              </Reveal>
            ))}
            <Reveal delay={0.3} className="bg-secondary p-6 text-secondary-foreground">
              <div className="flex items-center gap-2 font-display font-bold"><Clock className="h-5 w-5 text-primary" /> ساعات العمل</div>
              {HOURS.map((h) => <div key={h.day} className="mt-3 flex justify-between text-sm"><span className="text-secondary-foreground/70">{h.day}</span><span className={h.open ? "" : "text-primary font-bold"}>{h.time}</span></div>)}
              <div className="mt-6 flex flex-wrap gap-2">
                {socials.map(({ name: n, href, Icon }) => <a key={n} href={href} target="_blank" rel="noreferrer" aria-label={n} data-testid={`link-contact-social-${n}`} className="grid h-10 w-10 place-items-center border border-secondary-foreground/20 hover:bg-primary hover:border-primary transition-colors"><Icon className="h-4 w-4" /></a>)}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-8 border border-border bg-card">
            <div className="border-b border-border p-6">
              <div className="font-num text-xs tracking-widest text-primary">RFQ BUILDER</div>
              <h2 className="font-display mt-1 text-2xl md:text-3xl font-bold">منشئ طلب عرض السعر</h2>
            </div>
            <div className="grid gap-4 p-6 sm:grid-cols-3">
              <input className={field} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} data-testid="input-name" />
              <input className={field} placeholder="الشركة / المؤسسة" value={company} onChange={(e) => setCompany(e.target.value)} data-testid="input-company" />
              <input className={field} placeholder="مدينة التسليم" value={city} onChange={(e) => setCity(e.target.value)} data-testid="input-city" />
            </div>
            <div className="px-6 space-y-3">
              {lines.map((l, i) => {
                const p = products.find((x) => x.slug === l.slug)!;
                return (
                  <div key={i} className="grid gap-2 border border-border bg-background/60 p-3 sm:grid-cols-[1fr_1fr_90px_auto] items-center" data-testid={`row-line-${i}`}>
                    <select className={field} value={l.slug} onChange={(e) => update(i, { slug: e.target.value, variant: 0 })} data-testid={`select-product-${i}`}>
                      {products.map((x) => <option key={x.slug} value={x.slug}>{x.name}</option>)}
                    </select>
                    <select className={field} value={l.variant} onChange={(e) => update(i, { variant: Number(e.target.value) })} data-testid={`select-variant-${i}`}>
                      {p.variants.map((v, j) => <option key={j} value={j}>{v.size} — {v.thickness}</option>)}
                    </select>
                    <input className={`${field} font-num`} inputMode="numeric" value={l.qty} onChange={(e) => update(i, { qty: e.target.value.replace(/\D/g, "") })} placeholder="الكمية" data-testid={`input-qty-${i}`} />
                    <button disabled={lines.length === 1} onClick={() => setLines(lines.filter((_, j) => j !== i))} className="grid h-12 w-12 place-items-center border border-border hover:text-primary disabled:opacity-30" aria-label="حذف" data-testid={`button-remove-${i}`}><Trash2 className="h-4 w-4" /></button>
                  </div>
                );
              })}
              <button onClick={() => setLines([...lines, { slug: products[0].slug, variant: 0, qty: "1" }])} className="flex items-center gap-2 border border-dashed border-foreground/30 px-4 py-3 text-sm font-semibold hover:border-primary hover:text-primary" data-testid="button-add-line"><Plus className="h-4 w-4" /> إضافة بند</button>
            </div>
            <div className="p-6">
              <textarea className={`${field} min-h-[100px]`} placeholder="ملاحظات: أعمال قص أو ثني، موعد التسليم..." value={notes} onChange={(e) => setNotes(e.target.value)} data-testid="input-notes" />
              <div className="mt-4 border-r-4 border-primary bg-muted/60 p-4">
                <div className="mb-2 text-xs font-bold text-muted-foreground">معاينة الرسالة</div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7" data-testid="text-preview">{message}</pre>
              </div>
              <a href={waLink(message)} target="_blank" rel="noreferrer" data-testid="button-send-whatsapp"
                className="mt-5 flex items-center justify-center gap-3 bg-[#1f9d55] py-4 text-lg font-bold text-white transition-transform hover:-translate-y-0.5">
                <SiWhatsapp className="h-5 w-5" /> إرسال الطلب عبر واتساب
              </a>
            </div>
          </Reveal>
        </div>
      </section>
      <SocialCardsSection code="SOCIAL" />
    </>
  );
}
