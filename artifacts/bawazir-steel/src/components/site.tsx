import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Mail, MapPin, Clock, ArrowUpLeft } from "lucide-react";
import { SiWhatsapp, SiInstagram, SiX, SiSnapchat, SiYoutube, SiTiktok, SiFacebook } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { waLink, PHONE, EMAIL, HOURS, categories } from "@/data/products";

export const socials = [
  { name: "واتساب", handle: "+966 56 653 0299", desc: "تواصل فوري وطلبات عروض الأسعار", href: waLink("السلام عليكم، أرغب في التواصل مع باوزير للحديد"), Icon: SiWhatsapp },
  { name: "إنستغرام", handle: "@bawazirsteel", desc: "صور المنتجات وأعمال القص والتشكيل", href: "https://instagram.com/bawazirsteel", Icon: SiInstagram },
  { name: "تيك توك", handle: "@bawazirsteel", desc: "مقاطع خطوط الإنتاج والمكائن اليومية", href: "https://tiktok.com/@bawazirsteel", Icon: SiTiktok },
  { name: "سناب شات", handle: "@bawazirsteel", desc: "تغطيات مباشرة من المستودع والورشة", href: "https://snapchat.com/add/bawazirsteel", Icon: SiSnapchat },
  { name: "إكس", handle: "@bawazirsteel", desc: "آخر الأخبار والعروض للمقاولين", href: "https://x.com/bawazirsteel", Icon: SiX },
  { name: "فيسبوك", handle: "bawazirsteel", desc: "الصفحة الرسمية وأحدث التحديثات", href: "https://facebook.com/bawazirsteel", Icon: SiFacebook },
  { name: "لينكدإن", handle: "bawazirsteel", desc: "توريدات المشاريع وشراكات الأعمال", href: "https://linkedin.com/company/bawazirsteel", Icon: FaLinkedinIn },
  { name: "يوتيوب", handle: "@bawazirsteel", desc: "فيديوهات المكائن وعمليات التصنيع", href: "https://youtube.com/@bawazirsteel", Icon: SiYoutube },
];

const nav = [
  { href: "/", label: "الرئيسية" },
  { href: "/products", label: "المنتجات" },
  { href: "/about", label: "عن الشركة" },
  { href: "/contact", label: "تواصل معنا" },
];

export function Logo({ light = false }: { light?: boolean }) {
  const logoSrc = `${import.meta.env.BASE_URL}images/bawazir-logo.jpg`;
  return (
    <Link href="/" className="flex items-center gap-3" data-testid="link-logo">
      {light ? (
        <span className="inline-flex items-center bg-white px-3 py-1.5 border border-primary/40 shadow-sm">
          <img
            src={logoSrc}
            alt="شعار باوزير للحديد"
            className="h-12 w-auto object-contain"
          />
        </span>
      ) : (
        <img
          src={logoSrc}
          alt="شعار باوزير للحديد"
          className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply"
        />
      )}
      <span className="hidden lg:block border-r border-current/15 pr-3 leading-tight">
        <span className={`block text-xs font-semibold ${light ? "text-secondary-foreground/90" : "text-foreground/85"}`}>
          شركة الصفيح المعدني لمواد البناء
        </span>
        <span className={`block font-num text-[10px] tracking-[0.2em] mt-0.5 ${light ? "text-primary" : "text-muted-foreground"}`}>
          BAWAZER STEEL · EST. 2012
        </span>
      </span>
    </Link>
  );
}

function Header() {
  const [loc] = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    setOpen(false);
  }, [loc]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f();
    window.addEventListener("scroll", f);
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled ? "bg-background/90 backdrop-blur border-b border-border" : "bg-background"}`}>
      <div className="hidden md:flex bg-secondary text-secondary-foreground text-xs">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-2">
          <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" /> جدة، حي الأمير عبدالمجيد</span>
          <span className="flex items-center gap-6">
            <span className="flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-primary" /> {HOURS[0].day}: {HOURS[0].time}</span>
            <a href={`tel:${PHONE}`} className="font-num hover:text-primary" data-testid="link-topbar-phone">{PHONE}</a>
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-1">
          {nav.map((n) => {
            const active = n.href === "/" ? loc === "/" : loc.startsWith(n.href);
            return (
              <Link key={n.href} href={n.href} data-testid={`link-nav-${n.href.replace("/", "") || "home"}`}
                className={`relative px-4 py-2 text-sm font-semibold transition-colors ${active ? "text-primary" : "text-foreground/80 hover:text-foreground"}`}>
                {n.label}
                {active && <motion.span layoutId="navbar" className="absolute inset-x-4 -bottom-0.5 h-0.5 bg-primary" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          <a href={waLink("السلام عليكم، أرغب في الاستفسار عن منتجات باوزير للحديد")} target="_blank" rel="noreferrer" data-testid="button-nav-whatsapp"
            className="hidden sm:inline-flex items-center gap-2 bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:-translate-y-0.5">
            <SiWhatsapp className="h-4 w-4" /> اطلب عرض سعر
          </a>
          <button className="md:hidden p-2" onClick={() => setOpen(!open)} data-testid="button-menu" aria-label="القائمة">
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="py-3 font-display text-lg border-b border-border last:border-0" data-testid={`link-mobile-${n.href.replace("/", "") || "home"}`}>{n.label}</Link>
            ))}
            <a href={waLink()} target="_blank" rel="noreferrer" className="mt-4 flex items-center justify-center gap-2 bg-primary py-3 font-bold text-primary-foreground"><SiWhatsapp /> واتساب</a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground blueprint-dark">
      <div className="hazard h-2" />
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-12">
        <div className="md:col-span-4 space-y-5">
          <Logo light />
          <p className="text-sm leading-7 text-secondary-foreground/70">شركة الصفيح المعدني لمواد البناء. موردون للحديد التجاري والصناعي وورشة قص وتشكيل معادن في جدة منذ 2012.</p>
          <div className="flex flex-wrap gap-2">
            {socials.map(({ name, href, Icon }) => (
              <a key={name} href={href} target="_blank" rel="noreferrer" aria-label={name} data-testid={`link-social-${name}`}
                className="grid h-10 w-10 place-items-center border border-secondary-foreground/20 transition-colors hover:bg-primary hover:border-primary">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div className="md:col-span-3">
          <h4 className="font-display mb-4 text-sm tracking-widest text-primary">الأقسام</h4>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.id}><Link href={`/products?cat=${c.id}`} className="text-secondary-foreground/75 hover:text-primary">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <h4 className="font-display mb-4 text-sm tracking-widest text-primary">ساعات العمل</h4>
          {HOURS.map((h) => (
            <div key={h.day} className="mb-3 text-sm"><div className="text-secondary-foreground/60">{h.day}</div><div className="font-semibold">{h.time}</div></div>
          ))}
        </div>
        <div className="md:col-span-3 space-y-3 text-sm">
          <h4 className="font-display mb-4 text-sm tracking-widest text-primary">تواصل</h4>
          <a href={`tel:${PHONE}`} className="flex items-center gap-2 hover:text-primary"><Phone className="h-4 w-4" /><span className="font-num">{PHONE}</span></a>
          <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 hover:text-primary"><Mail className="h-4 w-4" /><span className="font-num">{EMAIL}</span></a>
          <div className="flex items-center gap-2"><MapPin className="h-4 w-4" /> جدة، حي الأمير عبدالمجيد</div>
        </div>
      </div>
      <div className="border-t border-secondary-foreground/10 py-5 text-center text-xs text-secondary-foreground/50">
        © <span className="font-num">{new Date().getFullYear()}</span> باوزير للحديد — شركة الصفيح المعدني لمواد البناء. جميع الحقوق محفوظة.
      </div>
    </footer>
  );
}

function FloatingWhatsApp() {
  return (
    <motion.a href={waLink("السلام عليكم، أرغب في عرض سعر")} target="_blank" rel="noreferrer" data-testid="button-floating-whatsapp"
      initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, type: "spring" }} whileHover={{ scale: 1.08 }}
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2 bg-[#1f9d55] px-4 py-3.5 text-white shadow-[0_10px_30px_-10px_rgba(20,60,40,.6)]" aria-label="واتساب">
      <SiWhatsapp className="h-6 w-6" />
      <span className="hidden sm:inline text-sm font-bold">واتساب مباشر</span>
    </motion.a>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [loc] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [loc]);
  return (
    <div className="flex min-h-[100dvh] flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
}

export function SectionLabel({ code, children }: { code: string; children: ReactNode }) {
  return (
    <div className="mb-4 flex items-center gap-3 text-xs font-semibold tracking-[0.2em] text-primary">
      <span className="font-num">{code}</span><span className="h-px w-10 bg-primary" /><span>{children}</span>
    </div>
  );
}

export function SocialCardsSection({ code = "05" }: { code?: string }) {
  return (
    <section className="border-t border-border bg-card py-20" id="social-channels">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <SectionLabel code={code}>التواصل الاجتماعي</SectionLabel>
            <h2 className="font-display text-3xl md:text-4xl font-bold">تابعنا وتواصل معنا عبر منصاتنا</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            اختر المنصة الأنسب لك للاطلاع على جديد المنتجات وأعمال القص والتشكيل أو التواصل المباشر مع فريق المبيعات.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socials.map(({ name, handle, desc, href, Icon }) => (
            <a
              key={name}
              href={href}
              target="_blank"
              rel="noreferrer"
              data-testid={`card-social-${name}`}
              className="group flex h-full flex-col justify-between border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-md"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center bg-secondary text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="h-5 w-5" />
                  </span>
                  <ArrowUpLeft className="h-4 w-4 text-muted-foreground transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1 group-hover:text-primary" />
                </div>
                <h3 className="font-display mt-5 text-lg font-bold">{name}</h3>
                <div className="font-num mt-1 text-xs font-semibold text-primary">{handle}</div>
              </div>
              <p className="mt-4 border-t border-border/70 pt-3 text-xs leading-6 text-muted-foreground">
                {desc}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageHero({ code, title, sub, image }: { code: string; title: string; sub: string; image: string }) {
  return (
    <section className="relative overflow-hidden bg-secondary text-secondary-foreground">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-l from-secondary via-secondary/85 to-secondary/40" />
      <div className="relative mx-auto max-w-7xl px-6 py-20 md:py-28">
        <SectionLabel code={code}>باوزير للحديد</SectionLabel>
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="font-display text-4xl md:text-6xl font-bold max-w-3xl leading-tight">{title}</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-5 max-w-2xl text-lg text-secondary-foreground/70 leading-8">{sub}</motion.p>
      </div>
      <div className="hazard h-1.5 relative" />
    </section>
  );
}
