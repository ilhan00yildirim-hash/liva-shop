import Link from "next/link";
import { dict, type Locale } from "@/lib/i18n";
import { products, type Category } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export default async function Shop({ params, searchParams }: { params: Promise<{ locale: Locale }>; searchParams: Promise<{ k?: string }> }) {
  const { locale } = await params;
  const { k } = await searchParams;
  const t = dict[locale];
  const cats: Category[] = ["abiye", "sets", "coats"];
  const active = cats.includes(k as Category) ? (k as Category) : undefined;
  const list = active ? products.filter((p) => p.category === active) : products;
  return (
    <div className="wrap">
      <div className="page-head"><h2>{active ? t.cats[active] : t.shopTitle}</h2><span className="orn" /></div>
      <div className="filters">
        <Link href={`/${locale}/shop`} className={!active ? "on" : ""}>{t.cats.all}</Link>
        {cats.map((c) => <Link key={c} href={`/${locale}/shop?k=${c}`} className={active === c ? "on" : ""}>{t.cats[c]}</Link>)}
      </div>
      <div className="grid" style={{ paddingBottom: 96 }}>{list.map((p) => <ProductCard key={p.slug} p={p} locale={locale} t={t} />)}</div>
    </div>
  );
}
