"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { locales, type Dict, type Locale } from "@/lib/i18n";
import { useCart } from "./cart";

export default function Header({ locale, t }: { locale: Locale; t: Dict }) {
  const [open, setOpen] = useState(false);
  const { count } = useCart();
  const path = usePathname();
  const swap = (l: Locale) => path.replace(/^\/(de|tr|en)/, `/${l}`);
  const L = (p: string) => `/${locale}${p}`;
  const links = (
    <>
      <li><Link href={L("/shop")} onClick={() => setOpen(false)}>{t.nav.new}</Link></li>
      <li><Link href={L("/shop?k=abiye")} onClick={() => setOpen(false)}>{t.nav.abiye}</Link></li>
      <li><Link href={L("/shop?k=sets")} onClick={() => setOpen(false)}>{t.nav.sets}</Link></li>
      <li><Link href={L("/shop?k=coats")} onClick={() => setOpen(false)}>{t.nav.coats}</Link></li>
      <li><Link href={L("/#schneiderei")} onClick={() => setOpen(false)}>{t.nav.tailor}</Link></li>
    </>
  );
  return (
    <>
      <div className="bar">{t.bar}</div>
      <header>
        <div className="wrap nav">
          <ul>{links}</ul>
          <button className="burger" aria-label="Menü" aria-expanded={open} onClick={() => setOpen(!open)}>☰</button>
          <Link href={L("")} className="logo" aria-label="LIVA Boutique Vienna">
            <span className="wm">LIVA<span className="b">Boutique</span><small>VIENNA</small></span>
          </Link>
          <div className="tools">
            <span className="lang">
              {locales.map((l, i) => (
                <span key={l}>{i > 0 && " / "}<Link href={swap(l)} className={l === locale ? "on" : ""}>{l.toUpperCase()}</Link></span>
              ))}
            </span>
            <Link href={L("/warenkorb")}>{t.nav.cart} ({count})</Link>
          </div>
        </div>
        <ul className={`mnav${open ? " open" : ""}`} style={{ listStyle: "none" }}>
          {links}
          <li className="lang">
            {locales.map((l) => (
              <Link key={l} href={swap(l)} className={l === locale ? "on" : ""} style={{ marginRight: 14 }}>{l.toUpperCase()}</Link>
            ))}
          </li>
        </ul>
      </header>
    </>
  );
}
