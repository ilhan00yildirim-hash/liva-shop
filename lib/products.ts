import type { Locale } from "./i18n";

export type Category = "abiye" | "sets" | "coats";
export type Product = {
  slug: string;
  brand: string;
  category: Category;
  name: Record<Locale, string>;
  description: Record<Locale, string>;
  priceCents: number;
  isNew?: boolean;
  image?: string;
  sizes: string[];
  colors: { name: Record<Locale, string>; hex: string }[];
};

// PLATZHALTER-KATALOG: Namen, Preise und Texte sind Beispiele und werden durch echte Produkte ersetzt.
const c = (de: string, tr: string, en: string, hex: string) => ({ name: { de, tr, en }, hex });
const black = c("Schwarz", "Siyah", "Black", "#1d1a18");
const brown = c("Braun", "Kahverengi", "Brown", "#6b4a36");
const bordeaux = c("Bordeaux", "Bordo", "Burgundy", "#6E1F2A");
const stone = c("Stein", "Taş", "Stone", "#c9bba6");
const green = c("Salbei", "Yeşil", "Sage", "#9aa58a");
const anthracite = c("Anthrazit", "Antrasit", "Charcoal", "#3d3f44");
const taupe = c("Taupe", "Vizon", "Taupe", "#8a7d70");
const aubergine = c("Aubergine", "Mürdüm", "Aubergine", "#5a2e33");

export const products: Product[] = [
  { slug: "jumpsuit-tulum", brand: "LIVA", category: "sets", isNew: true, priceCents: 6990, image: "/ig/DeBTmPwsnzo.jpg",
    name: { de: "Jumpsuit „Tulum“", tr: "Tulum", en: "Jumpsuit “Tulum”" },
    description: { de: "Fließender Jumpsuit mit Bindegürtel.", tr: "Kemerli, dökümlü tulum.", en: "Flowing jumpsuit with tie belt." },
    sizes: ["38", "40", "42", "44"], colors: [green, black, brown, bordeaux, stone] },
  { slug: "wollmantel-guertel", brand: "Miori", category: "coats", isNew: true, priceCents: 12900, image: "/ig/Dg1sLCXN8vC.jpg",
    name: { de: "Wollmantel mit Gürtel", tr: "Kemerli Kaban", en: "Belted wool coat" },
    description: { de: "Langer, klassischer Mantel mit Bindegürtel.", tr: "Kemerli, uzun klasik kaban.", en: "Long classic coat with tie belt." },
    sizes: ["38", "40", "42", "44", "46"], colors: [anthracite, taupe] },
  { slug: "strick-zweiteiler", brand: "Maisa", category: "sets", isNew: true, priceCents: 7990, image: "/ig/Dg1vmw7s8nU.jpg",
    name: { de: "Strick-Zweiteiler", tr: "Triko Takım", en: "Knit two-piece" },
    description: { de: "Weicher Zweiteiler aus Pullover und langem Rock.", tr: "Kazak ve uzun etekten oluşan yumuşak takım.", en: "Soft set of jumper and long skirt." },
    sizes: ["S", "M", "L", "XL"], colors: [aubergine, anthracite] },
  { slug: "steppmantel-kapuze", brand: "Hilay", category: "coats", isNew: true, priceCents: 13900, image: "/ig/Dg1tX9gtnNe.jpg",
    name: { de: "Steppmantel mit Fellkapuze", tr: "Kürk Kapüşonlu Kapitone Mont", en: "Quilted coat with fur hood" },
    description: { de: "Warmer, langer Steppmantel mit Kapuze.", tr: "Kapüşonlu, sıcak ve uzun kapitone mont.", en: "Warm long quilted coat with hood." },
    sizes: ["38", "40", "42", "44", "46"], colors: [black] },
  { slug: "trenchmantel", brand: "Merwiş", category: "coats", priceCents: 10900, image: "/ig/Dg1sPcMt2wk.jpg",
    name: { de: "Trenchmantel", tr: "Trençkot", en: "Trench coat" },
    description: { de: "Leichter Trenchmantel mit Gürtel.", tr: "Kemerli hafif trençkot.", en: "Light trench coat with belt." },
    sizes: ["38", "40", "42", "44"], colors: [taupe] },
  { slug: "mantel-taupe", brand: "Miori", category: "coats", priceCents: 11900, image: "/ig/Dg1sGzxtThj.jpg",
    name: { de: "Mantel mit Gürtel", tr: "Kemerli Kaban", en: "Belted coat" },
    description: { de: "Eleganter Mantel in warmem Grau.", tr: "Sıcak gri tonunda şık kaban.", en: "Elegant coat in warm grey." },
    sizes: ["38", "40", "42", "44"], colors: [taupe, anthracite] },
  { slug: "steppmantel-braun", brand: "Hilay", category: "coats", priceCents: 9900, image: "/ig/Dg1tSQjt6-Q.jpg",
    name: { de: "Steppmantel", tr: "Kapitone Mont", en: "Quilted coat" },
    description: { de: "Leichter, langer Steppmantel.", tr: "Hafif, uzun kapitone mont.", en: "Light, long quilted coat." },
    sizes: ["38", "40", "42", "44"], colors: [brown] },
  { slug: "steppmantel-lang", brand: "Hilay", category: "coats", priceCents: 11900, image: "/ig/Dg1tcopNhOe.jpg",
    name: { de: "Langer Steppmantel", tr: "Uzun Kapitone Mont", en: "Long quilted coat" },
    description: { de: "Langer Steppmantel mit Gürtel.", tr: "Kemerli uzun kapitone mont.", en: "Long quilted coat with belt." },
    sizes: ["38", "40", "42", "44", "46"], colors: [black] },
  { slug: "strick-zweiteiler-grau", brand: "Maisa", category: "sets", priceCents: 7990, image: "/ig/Dg1vkEhs-HB.jpg",
    name: { de: "Strick-Zweiteiler Grau", tr: "Gri Triko Takım", en: "Grey knit two-piece" },
    description: { de: "Zweiteiler aus Pullover und Plisseerock.", tr: "Kazak ve pliseli etekten takım.", en: "Jumper and pleated skirt set." },
    sizes: ["S", "M", "L", "XL"], colors: [anthracite] },
  { slug: "wildleder-jacke", brand: "Merwiş", category: "sets", priceCents: 8990, image: "/ig/Dg1vqWtMnWw.jpg",
    name: { de: "Jacke in Wildlederoptik", tr: "Süet Görünümlü Ceket", en: "Suede-look jacket" },
    description: { de: "Weiche Jacke mit Stehkragen und Knopfleiste.", tr: "Dik yakalı, düğmeli yumuşak ceket.", en: "Soft jacket with stand collar and buttons." },
    sizes: ["S", "M", "L", "XL"], colors: [brown] },
  { slug: "abaya-satin", brand: "Miori", category: "abiye", priceCents: 8990,
    name: { de: "Abaya Satin", tr: "Saten Abaya", en: "Satin abaya" },
    description: { de: "Elegante Satin-Abaya mit weichem Fall.", tr: "Yumuşak dökümlü zarif saten abaya.", en: "Elegant satin abaya with a soft drape." },
    sizes: ["36", "38", "40", "42", "44"], colors: [black, bordeaux] },
  { slug: "abendkleid", brand: "Merwiş", category: "abiye", priceCents: 12900,
    name: { de: "Abendkleid", tr: "Abiye Elbise", en: "Evening dress" },
    description: { de: "Bodenlanges Abendkleid mit Spitzendetails.", tr: "Dantel detaylı uzun abiye.", en: "Floor-length evening dress with lace details." },
    sizes: ["38", "40", "42", "44"], colors: [bordeaux, green] },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const formatPrice = (cents: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "en" ? "en-AT" : locale === "tr" ? "tr-AT" : "de-AT", { style: "currency", currency: "EUR" }).format(cents / 100);
