# LIVA Boutique Vienna – Onlineshop

Next.js 16 (App Router), drei Sprachen (`/de`, `/tr`, `/en`), Warenkorb im Browser, Bezahlung über Stripe Checkout.

## Starten
    npm install
    npm run dev   # http://localhost:3000

## Umgebungsvariablen (.env.local, nicht einchecken)
- `STRIPE_SECRET_KEY` – Stripe-Geheimschlüssel (ohne ihn zeigt der Warenkorb den Hinweis „Bestellung per WhatsApp/Instagram“)
- `STRIPE_SHIPPING_RATES` – optional, kommagetrennte Stripe-Versandtarif-IDs
- `SITE_URL` – öffentliche Adresse, z. B. https://livaboutique.at
- `NEXT_PUBLIC_WHATSAPP` – WhatsApp-Nummer ohne +, z. B. 43660…

## Inhalte
- Produkte: `lib/products.ts` (zurzeit Beispielprodukte)
- Texte DE/TR/EN: `lib/i18n.ts`
- Rechtstexte: `app/[locale]/rechtliches/[doc]/page.tsx` (Platzhalter)
