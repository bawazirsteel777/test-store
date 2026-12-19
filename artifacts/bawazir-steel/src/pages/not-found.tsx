import { Link } from "wouter";

export default function NotFound() {
  return (
    <section className="blueprint grid min-h-[60vh] place-items-center px-6 py-24 text-center">
      <div>
        <div className="font-num text-8xl font-semibold text-primary">404</div>
        <h1 className="font-display mt-4 text-3xl font-bold">هذه القطعة غير موجودة في المستودع</h1>
        <p className="mt-3 text-muted-foreground">ربما تم نقل الصفحة أو أن الرابط غير صحيح.</p>
        <Link href="/products" className="mt-8 inline-block bg-primary px-6 py-3 font-bold text-primary-foreground" data-testid="link-404-catalog">العودة إلى الكتالوج</Link>
      </div>
    </section>
  );
}
