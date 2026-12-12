import Stripe from "stripe";
import { NextResponse } from "next/server";
import { getProduct } from "@/lib/products";
import { isLocale, type Locale } from "@/lib/i18n";

// Erstellt eine Stripe-Checkout-Sitzung. Preise kommen immer vom Server, nie vom Browser.
export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return NextResponse.json({ error: "payments_not_configured" }, { status: 503 });

  const body = await req.json().catch(() => null);
  const locale: Locale = typeof body?.locale === "string" && isLocale(body.locale) ? body.locale : "de";
  const items: { slug: string; size: string; color: string; qty: number }[] = Array.isArray(body?.items) ? body.items.slice(0, 30) : [];

  const line_items = items.flatMap((i) => {
    const p = getProduct(String(i.slug));
    const qty = Math.max(1, Math.min(10, Number(i.qty) || 1));
    if (!p || !p.sizes.includes(String(i.size))) return [];
    return [{
      quantity: qty,
      price_data: {
        currency: "eur",
        unit_amount: p.priceCents,
        product_data: { name: `${p.name[locale]} – ${String(i.color).slice(0, 40)}, ${i.size}`, metadata: { slug: p.slug } },
      },
    }];
  });
  if (!line_items.length) return NextResponse.json({ error: "empty" }, { status: 400 });

  const origin = process.env.SITE_URL || new URL(req.url).origin;
  const stripe = new Stripe(key);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items,
    locale: locale === "tr" ? "tr" : locale === "en" ? "en" : "de",
    shipping_address_collection: { allowed_countries: ["AT", "DE", "NL", "BE", "FR", "CH", "IT", "DK", "SE", "LU"] },
    shipping_options: (process.env.STRIPE_SHIPPING_RATES || "").split(",").filter(Boolean).map((r) => ({ shipping_rate: r.trim() })),
    phone_number_collection: { enabled: true },
    success_url: `${origin}/${locale}/warenkorb?ok=1`,
    cancel_url: `${origin}/${locale}/warenkorb`,
  });
  return NextResponse.json({ url: session.url });
}
