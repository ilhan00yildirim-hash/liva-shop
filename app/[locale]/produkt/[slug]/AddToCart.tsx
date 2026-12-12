"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/components/cart";
import type { Dict } from "@/lib/i18n";

export default function AddToCart({ slug, sizes, colors, t, cartHref, cartLabel }: {
  slug: string; sizes: string[]; colors: { hex: string; label: string }[]; t: Dict["pdp"]; cartHref: string; cartLabel: string;
}) {
  const { add } = useCart();
  const [size, setSize] = useState("");
  const [color, setColor] = useState(colors.length === 1 ? colors[0].label : "");
  const [msg, setMsg] = useState("");
  return (
    <>
      <div className="opt"><p>{t.color}{color && `: ${color}`}</p><div className="row">
        {colors.map((c) => <button key={c.hex} className={`sw${color === c.label ? " on" : ""}`} style={{ background: c.hex }} aria-label={c.label} onClick={() => setColor(c.label)} />)}
      </div></div>
      <div className="opt"><p>{t.size}</p><div className="row">
        {sizes.map((s) => <button key={s} className={size === s ? "on" : ""} onClick={() => setSize(s)}>{s}</button>)}
      </div></div>
      <button className="btn dark" onClick={() => {
        if (!size || !color) return setMsg(t.pick);
        add({ slug, size, color }); setMsg(t.added);
      }}>{t.add}</button>
      {msg && <div className="flash">{msg}{msg === t.added && <> · <Link href={cartHref} style={{ textDecoration: "underline" }}>{cartLabel}</Link></>}</div>}
    </>
  );
}
