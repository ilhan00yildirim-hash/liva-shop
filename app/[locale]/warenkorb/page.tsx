import { Suspense } from "react";
import type { Locale } from "@/lib/i18n";
import Cart from "./Cart";

export default async function CartPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  return <Suspense><Cart locale={locale} /></Suspense>;
}
