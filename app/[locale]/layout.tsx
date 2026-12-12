import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Cormorant_Garamond, Great_Vibes, Inter } from "next/font/google";
import "../globals.css";
import { dict, isLocale, locales } from "@/lib/i18n";
import { CartProvider } from "@/components/cart";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const serif = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif" });
const script = Great_Vibes({ subsets: ["latin", "latin-ext"], weight: "400", variable: "--font-script" });
const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const generateStaticParams = () => locales.map((locale) => ({ locale }));

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const t = dict[isLocale(locale) ? locale : "de"];
  return {
    title: { default: "LIVA Boutique Vienna", template: "%s · LIVA Boutique Vienna" },
    description: t.hero.lead,
    alternates: { languages: { de: "/de", tr: "/tr", en: "/en" } },
  };
}

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dict[locale];
  return (
    <html lang={locale} className={`${serif.variable} ${script.variable} ${sans.variable}`}>
      <body>
        <CartProvider>
          <Header locale={locale} t={t} />
          <main>{children}</main>
          <Footer locale={locale} t={t} />
        </CartProvider>
      </body>
    </html>
  );
}
