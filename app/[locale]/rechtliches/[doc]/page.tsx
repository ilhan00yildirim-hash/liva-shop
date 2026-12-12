import { notFound } from "next/navigation";
import { locales } from "@/lib/i18n";

const docs: Record<string, { title: string; body: string }> = {
  impressum: { title: "Impressum", body: "PLATZHALTER. Pflichtangaben nach § 5 ECG und § 25 MedienG: Name bzw. Firma, Rechtsform, Anschrift (Favoritenstraße 142, 1100 Wien), E-Mail, Telefon, UID-Nummer, Gewerbebehörde, Mitgliedschaft Wirtschaftskammer, Firmenbuchnummer falls vorhanden." },
  datenschutz: { title: "Datenschutzerklärung", body: "PLATZHALTER. Wird mit den echten Angaben (Verantwortliche, Hosting, Stripe als Zahlungsdienstleister, Rechte der Betroffenen nach DSGVO) erstellt." },
  agb: { title: "Allgemeine Geschäftsbedingungen", body: "PLATZHALTER. AGB für den Onlineverkauf an Verbraucherinnen in Österreich und der EU." },
  widerruf: { title: "Widerrufsbelehrung & Rückgabe", body: "PLATZHALTER. 14-tägiges Rücktrittsrecht nach dem Fern- und Auswärtsgeschäfte-Gesetz (FAGG), Muster-Widerrufsformular." },
  versand: { title: "Versand & Lieferung", body: "PLATZHALTER. Versandkosten und Lieferzeiten für Österreich und die EU, Abholung in der Boutique." },
};

export const generateStaticParams = () => locales.flatMap((locale) => Object.keys(docs).map((doc) => ({ locale, doc })));

export default async function LegalPage({ params }: { params: Promise<{ doc: string }> }) {
  const { doc } = await params;
  const d = docs[doc];
  if (!d) notFound();
  return (
    <div className="wrap legaltext">
      <div className="page-head" style={{ textAlign: "left" }}><h2>{d.title}</h2></div>
      <p>{d.body}</p>
    </div>
  );
}
