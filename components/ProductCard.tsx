import Link from "next/link";
import { formatPrice, type Product } from "@/lib/products";
import type { Dict, Locale } from "@/lib/i18n";

export default function ProductCard({ p, locale, t }: { p: Product; locale: Locale; t: Dict }) {
  return (
    <div className="card">
      <Link href={`/${locale}/produkt/${p.slug}`}>
        <div className={`ph${p.image ? " has" : ""}`} data-label={p.brand}>{p.image && <img src={p.image} alt={p.name[locale]} loading="lazy" />}{p.isNew && <span className="tag">{t.badgeNew}</span>}</div>
        <h3>{p.name[locale]}</h3>
        <p className="price">{formatPrice(p.priceCents, locale)}</p>
        <div className="dots">{p.colors.map((c) => <i key={c.hex} style={{ background: c.hex }} title={c.name[locale]} />)}</div>
      </Link>
    </div>
  );
}
