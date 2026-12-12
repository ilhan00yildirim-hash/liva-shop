export const locales = ["de", "tr", "en"] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (l: string): l is Locale => (locales as readonly string[]).includes(l);

const de = {
  bar: "Versand in ganz Europa · Abholung in der Boutique · Änderungsschneiderei im Haus",
  nav: { new: "Neu", abiye: "Abiye & Abaya", sets: "Sets", coats: "Mäntel", tailor: "Schneiderei", cart: "Warenkorb", shop: "Shop" },
  hero: { hello: "Hoş geldiniz", title1: "Elegante Damenmode", title2: "aus", city: "Wien",
    lead: "Abendkleider, Abayas, Sets und Mäntel von Miori, Maisa, Hilay und Merwiş. Online bestellen, in ganz Europa geliefert, oder persönlich anprobieren.",
    cta: "Jetzt entdecken", visit: "Boutique besuchen" },
  usp: [["Europaweiter Versand", "Schnell und sicher verpackt"], ["Abholung in Wien", "Favoritenstraße 142"], ["Schneiderei im Haus", "Änderungen nach Maß"], ["Sicher bezahlen", "Karte, Apple Pay, Klarna"]],
  sale: { script: "Indirim devam ediyor", title: "Bis zu −20 %", sub: "Auf ausgewählte Modelle · nur solange der Vorrat reicht" },
  newIn: "Neu eingetroffen", all: "Alle ansehen", badgeNew: "Neu",
  cats: { abiye: "Abiye & Abaya", sets: "Sets", coats: "Wintermäntel", all: "Alle" },
  tailor: { script: "Terzi", title: "Änderungsschneiderei im Haus", text: "Kürzen, enger machen, anpassen: Unsere Schneiderei sorgt dafür, dass jedes Teil perfekt sitzt. Auch für Kleidung, die nicht bei uns gekauft wurde.", cta: "Termin per WhatsApp" },
  about: { eyebrow: "Über uns", title: "Eine Boutique mit Herz, mitten in Favoriten.", text: "Platzhalter: Hier kommt die Geschichte von LIVA hin, wer hinter der Boutique steht und was bei der Auswahl wichtig ist.", cta: "Mehr erfahren" },
  visit: { eyebrow: "Besuch uns", title: "LIVA Boutique in Wien", address: "Adresse", way: "Anfahrt", wayText: "U1 Reumannplatz, 2 Minuten zu Fuß", hours: "Öffnungszeiten", contact: "Kontakt", route: "Route planen",
    days: [["Montag bis Freitag", "09:00 – 19:00"], ["Samstag", "09:00 – 18:00"], ["Sonntag", "geschlossen"]] },
  insta: "Auf Instagram folgen",
  footer: { shop: "Shop", service: "Service", legal: "Rechtliches", shipping: "Versand & Lieferung", returns: "Rückgabe", sizes: "Größentabelle", contact: "Kontakt", imprint: "Impressum", privacy: "Datenschutz", terms: "AGB", withdrawal: "Widerruf" },
  pdp: { size: "Größe", color: "Farbe", add: "In den Warenkorb", added: "Zum Warenkorb hinzugefügt", pick: "Bitte Größe und Farbe wählen", shipNote: "Versand in 2 bis 5 Werktagen in Österreich, EU-weit 3 bis 8 Werktage. Kostenlose Abholung in der Boutique." },
  cart: { title: "Warenkorb", empty: "Dein Warenkorb ist leer.", total: "Zwischensumme", checkout: "Zur Kasse", remove: "Entfernen", shippingHint: "Versandkosten werden an der Kasse berechnet.", noPay: "Die Online-Zahlung wird gerade eingerichtet. Bitte bestelle vorerst per WhatsApp oder Instagram.", thanks: "Danke für deine Bestellung! Du bekommst gleich eine Bestätigung per E-Mail.", continue: "Weiter einkaufen" },
  shopTitle: "Kollektion",
};
type Dict = typeof de;

const tr: Dict = {
  bar: "Tüm Avrupa'ya kargo · Butikten teslim alma · Butiğimizde terzi hizmeti",
  nav: { new: "Yeni", abiye: "Abiye & Abaya", sets: "Takımlar", coats: "Montlar", tailor: "Terzi", cart: "Sepet", shop: "Mağaza" },
  hero: { hello: "Hoş geldiniz", title1: "Zarif kadın modası", title2: "", city: "Viyana'dan",
    lead: "Miori, Maisa, Hilay ve Merwiş'ten abiye, abaya, takım ve montlar. Online sipariş verin, tüm Avrupa'ya gönderelim ya da butiğimizde deneyin.",
    cta: "Keşfet", visit: "Butiğimizi ziyaret edin" },
  usp: [["Avrupa'ya kargo", "Hızlı ve özenli paketleme"], ["Viyana'da teslim alma", "Favoritenstraße 142"], ["Terzi hizmeti", "Ölçüye göre tadilat"], ["Güvenli ödeme", "Kart, Apple Pay, Klarna"]],
  sale: { script: "İndirim devam ediyor", title: "%20'ye varan indirim", sub: "Seçili modellerde · stoklarla sınırlı" },
  newIn: "Yeni gelenler", all: "Tümünü gör", badgeNew: "Yeni",
  cats: { abiye: "Abiye & Abaya", sets: "Takımlar", coats: "Kışlık Mont", all: "Tümü" },
  tailor: { script: "Terzi", title: "Butiğimizde terzi hizmeti", text: "Paça, daraltma, tadilat: Terzimiz her parçanın üzerinize tam oturmasını sağlar. Başka yerden aldığınız kıyafetler için de.", cta: "WhatsApp'tan randevu" },
  about: { eyebrow: "Hakkımızda", title: "Favoriten'in kalbinde, gönülden bir butik.", text: "Yer tutucu: LIVA'nın hikâyesi buraya gelecek.", cta: "Devamı" },
  visit: { eyebrow: "Bizi ziyaret edin", title: "LIVA Boutique Viyana", address: "Adres", way: "Ulaşım", wayText: "U1 Reumannplatz, 2 dakika yürüme", hours: "Açılış saatleri", contact: "İletişim", route: "Yol tarifi",
    days: [["Pazartesi – Cuma", "09:00 – 19:00"], ["Cumartesi", "09:00 – 18:00"], ["Pazar", "kapalı"]] },
  insta: "Instagram'da takip et",
  footer: { shop: "Mağaza", service: "Hizmet", legal: "Yasal", shipping: "Kargo & Teslimat", returns: "İade", sizes: "Beden tablosu", contact: "İletişim", imprint: "Künye", privacy: "Gizlilik", terms: "Satış koşulları", withdrawal: "Cayma hakkı" },
  pdp: { size: "Beden", color: "Renk", add: "Sepete ekle", added: "Sepete eklendi", pick: "Lütfen beden ve renk seçin", shipNote: "Avusturya içi 2–5 iş günü, AB genelinde 3–8 iş günü. Butikten ücretsiz teslim alma." },
  cart: { title: "Sepet", empty: "Sepetiniz boş.", total: "Ara toplam", checkout: "Ödemeye geç", remove: "Kaldır", shippingHint: "Kargo ücreti ödeme adımında hesaplanır.", noPay: "Online ödeme şu anda hazırlanıyor. Lütfen şimdilik WhatsApp veya Instagram üzerinden sipariş verin.", thanks: "Siparişiniz için teşekkürler! Onay e-postası birazdan gelecek.", continue: "Alışverişe devam" },
  shopTitle: "Koleksiyon",
};

const en: Dict = {
  bar: "Shipping across Europe · Pick-up in the boutique · In-house tailoring",
  nav: { new: "New", abiye: "Evening & Abaya", sets: "Sets", coats: "Coats", tailor: "Tailoring", cart: "Bag", shop: "Shop" },
  hero: { hello: "Hoş geldiniz", title1: "Elegant womenswear", title2: "from", city: "Vienna",
    lead: "Evening dresses, abayas, sets and coats by Miori, Maisa, Hilay and Merwiş. Order online with delivery across Europe, or try on in person.",
    cta: "Discover now", visit: "Visit the boutique" },
  usp: [["Shipping across Europe", "Fast and carefully packed"], ["Pick-up in Vienna", "Favoritenstraße 142"], ["In-house tailoring", "Made-to-measure alterations"], ["Secure payment", "Card, Apple Pay, Klarna"]],
  sale: { script: "Sale continues", title: "Up to −20 %", sub: "On selected styles · while stocks last" },
  newIn: "New arrivals", all: "View all", badgeNew: "New",
  cats: { abiye: "Evening & Abaya", sets: "Sets", coats: "Winter coats", all: "All" },
  tailor: { script: "Terzi", title: "In-house tailoring", text: "Hemming, taking in, adjusting: our tailor makes sure every piece fits perfectly, even clothes you bought elsewhere.", cta: "Book via WhatsApp" },
  about: { eyebrow: "About us", title: "A boutique with heart, in the middle of Favoriten.", text: "Placeholder: the story of LIVA goes here.", cta: "Read more" },
  visit: { eyebrow: "Visit us", title: "LIVA Boutique in Vienna", address: "Address", way: "Getting here", wayText: "U1 Reumannplatz, 2 minutes on foot", hours: "Opening hours", contact: "Contact", route: "Get directions",
    days: [["Monday to Friday", "09:00 – 19:00"], ["Saturday", "09:00 – 18:00"], ["Sunday", "closed"]] },
  insta: "Follow on Instagram",
  footer: { shop: "Shop", service: "Service", legal: "Legal", shipping: "Shipping & delivery", returns: "Returns", sizes: "Size guide", contact: "Contact", imprint: "Imprint", privacy: "Privacy", terms: "Terms", withdrawal: "Right of withdrawal" },
  pdp: { size: "Size", color: "Colour", add: "Add to bag", added: "Added to bag", pick: "Please choose size and colour", shipNote: "Delivery in 2–5 working days in Austria, 3–8 days across the EU. Free pick-up in the boutique." },
  cart: { title: "Shopping bag", empty: "Your bag is empty.", total: "Subtotal", checkout: "Checkout", remove: "Remove", shippingHint: "Shipping is calculated at checkout.", noPay: "Online payment is being set up. For now, please order via WhatsApp or Instagram.", thanks: "Thank you for your order! A confirmation email is on its way.", continue: "Continue shopping" },
  shopTitle: "Collection",
};

export const dict: Record<Locale, Dict> = { de, tr, en };
export type { Dict };
