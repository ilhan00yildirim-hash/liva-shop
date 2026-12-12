import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { dict, locales, type Locale } from "@/lib/i18n";
import { formatPrice, getProduct, products } from "@/lib/products";
import AddToCart from "./AddToCart";

export const generateStaticParams = () => locales.flatMap((locale) => products.map((p) => ({ locale, slug: p.slug })));

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  return p ? { title: p.name[locale], description: p.description[locale] } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const t = dict[locale];
  return (
    <div className="wrap pdp">
      <div className={`ph${p.image ? " has" : ""}`} data-label="Produktfoto">{p.image && <img src={p.image} alt={p.name[locale]} />}</div>
      <div>
        <p className="brand">{p.brand}</p>
        <h1>{p.name[locale]}</h1>
        <p className="price">{formatPrice(p.priceCents, locale)}</p>
        <AddToCart slug={p.slug} sizes={p.sizes} colors={p.colors.map((c) => ({ hex: c.hex, label: c.name[locale] }))} t={t.pdp} cartHref={`/${locale}/warenkorb`} cartLabel={t.nav.cart} />
        <p className="note">{t.pdp.shipNote}</p>
        <p className="desc">{p.description[locale]}</p>
      </div>
    </div>
  );
}
