"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useCart } from "@/components/cart";
import { dict, type Locale } from "@/lib/i18n";
import { formatPrice, getProduct } from "@/lib/products";

export default function Cart({ locale }: { locale: Locale }) {
  const t = dict[locale];
  const { items, setQty, clear } = useCart();
  const sp = useSearchParams();
  const success = sp.get("ok") === "1";
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (success) clear(); }, [success]); // eslint-disable-line react-hooks/exhaustive-deps

  const lines = items.map((i, idx) => ({ ...i, idx, p: getProduct(i.slug) })).filter((l) => l.p);
  const total = lines.reduce((s, l) => s + l.p!.priceCents * l.qty, 0);

  async function checkout() {
    setBusy(true); setMsg("");
    try {
      const r = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ items, locale }) });
      const j = await r.json();
      if (j.url) window.location.href = j.url; else setMsg(t.cart.noPay);
    } catch { setMsg(t.cart.noPay); }
    setBusy(false);
  }

  return (
    <div className="wrap cart">
      <div className="page-head"><h2>{t.cart.title}</h2><span className="orn" /></div>
      {success && <div className="flash">{t.cart.thanks}</div>}
      {lines.length === 0 ? (
        <div className="empty"><p>{t.cart.empty}</p><br /><Link className="btn dark" href={`/${locale}/shop`}>{t.cart.continue}</Link></div>
      ) : (
        <>
          {lines.map((l) => (
            <div className="line" key={l.idx}>
              <div className={`ph${l.p!.image ? " has" : ""}`}>{l.p!.image && <img src={l.p!.image} alt="" />}</div>
              <div>
                <Link href={`/${locale}/produkt/${l.slug}`}>{l.p!.name[locale]}</Link><br />
                <small>{l.color} · {t.pdp.size} {l.size}</small>
                <div className="qty">
                  <button onClick={() => setQty(l.idx, l.qty - 1)} aria-label="−">−</button>{l.qty}
                  <button onClick={() => setQty(l.idx, l.qty + 1)} aria-label="+">+</button>
                  <button style={{ width: "auto", border: 0, textDecoration: "underline", fontSize: 12 }} onClick={() => setQty(l.idx, 0)}>{t.cart.remove}</button>
                </div>
              </div>
              <div>{formatPrice(l.p!.priceCents * l.qty, locale)}</div>
            </div>
          ))}
          <div className="sum"><span>{t.cart.total}</span><b>{formatPrice(total, locale)}</b></div>
          <p className="note" style={{ color: "var(--taupe)", fontSize: 13, marginBottom: 20 }}>{t.cart.shippingHint}</p>
          <button className="btn dark" style={{ width: "100%", padding: 18 }} disabled={busy} onClick={checkout}>{t.cart.checkout}</button>
          {msg && <div className="flash">{msg}</div>}
        </>
      )}
    </div>
  );
}
