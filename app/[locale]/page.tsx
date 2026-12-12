import Link from "next/link";
import { dict, type Locale } from "@/lib/i18n";
import { products } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

const WHATSAPP = process.env.NEXT_PUBLIC_WHATSAPP || ""; // z. B. 43660xxxxxxx
const MAPS = "https://www.google.com/maps/search/?api=1&query=Favoritenstra%C3%9Fe+142%2C+1100+Wien";

export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const t = dict[locale];
  const L = (p: string) => `/${locale}${p}`;
  const wa = WHATSAPP ? `https://wa.me/${WHATSAPP}` : "https://www.instagram.com/livaboutiquevienna/";
  return (
    <>
      <div className="hero">
        <div className="ph has" data-label="Kampagnenfoto"><img src="/ig/Dg1sLCXN8vC.jpg" alt="" /></div>
        <div className="hero-text">
          <img className="hero-logo" src="/logo-800.png" alt="LIVA Boutique" width={180} height={180} />
          <span className="script">{t.hero.hello}</span>
          <h1>{t.hero.title1}<br />{t.hero.title2} <em>{t.hero.city}</em></h1>
          <span className="orn" />
          <p className="lead">{t.hero.lead}</p>
          <div className="btns">
            <Link className="btn dark" href={L("/shop")}>{t.hero.cta}</Link>
            <a className="btn" href="#besuch">{t.hero.visit}</a>
          </div>
        </div>
      </div>

      <div className="usp wrap">{t.usp.map(([b, s]) => <div key={b}><b>{b}</b>{s}</div>)}</div>

      <div className="sale"><span className="script">{t.sale.script}</span><h2>{t.sale.title}</h2><p>{t.sale.sub}</p></div>

      <section><div className="wrap">
        <div className="head"><h2>{t.newIn}</h2><Link className="link" href={L("/shop")}>{t.all}</Link></div>
        <div className="grid">{products.filter((p) => p.isNew).concat(products.filter((p) => !p.isNew)).slice(0, 4).map((p) => <ProductCard key={p.slug} p={p} locale={locale} t={t} />)}</div>
      </div></section>

      <section style={{ paddingTop: 0 }}><div className="wrap"><div className="cats">
        <Link className="cat big" href={L("/shop?k=abiye")}><div className="ph has" data-label="Foto"><img src="/ig/DeBTmPwsnzo.jpg" alt="" /></div><span>{t.cats.abiye}</span></Link>
        <Link className="cat" href={L("/shop?k=sets")}><div className="ph has" data-label="Foto"><img src="/ig/Dg1vmw7s8nU.jpg" alt="" /></div><span>{t.cats.sets}</span></Link>
        <Link className="cat" href={L("/shop?k=coats")}><div className="ph has" data-label="Foto"><img src="/ig/Dg1sGzxtThj.jpg" alt="" /></div><span>{t.cats.coats}</span></Link>
      </div></div></section>

      <div className="wrap"><div className="brands"><span>MIORI</span><span>MAISA</span><span>HILAY</span><span>MERWİŞ</span></div></div>

      <section id="schneiderei"><div className="wrap tailor">
        <div><span className="script">{t.tailor.script}</span><h2>{t.tailor.title}</h2><span className="orn" />
          <p style={{ color: "#5a4a40", maxWidth: 460, marginBottom: 30 }}>{t.tailor.text}</p>
          <a className="btn dark" href={wa} target="_blank" rel="noreferrer">{t.tailor.cta}</a></div>
        <div className="ph has" data-label="Foto Schneiderei"><img src="/ig/Dg1tcopNhOe.jpg" alt="" /></div>
      </div></section>

      <section style={{ background: "var(--sand)" }}><div className="wrap about">
        <div className="ph has" data-label="Foto Boutique"><img src="/ig/Dg1sPcMt2wk.jpg" alt="" /></div>
        <div><p className="eyebrow">{t.about.eyebrow}</p><h2>{t.about.title}</h2><span className="orn" /><p>{t.about.text}</p></div>
      </div></section>

      <section className="visit" id="besuch"><div className="wrap">
        <div><p className="eyebrow" style={{ color: "var(--champ)" }}>{t.visit.eyebrow}</p><h2>{t.visit.title}</h2>
          <dl>
            <dt>{t.visit.address}</dt><dd>Favoritenstraße 142, 1100 Wien</dd>
            <dt>{t.visit.way}</dt><dd>{t.visit.wayText}</dd>
            <dt>{t.visit.hours}</dt><dd><table className="hours"><tbody>{t.visit.days.map(([d, h]) => <tr key={d}><td>{d}</td><td>{h}</td></tr>)}</tbody></table></dd>
            <dt>{t.visit.contact}</dt><dd>Instagram @livaboutiquevienna</dd>
          </dl>
          <a className="btn" href={MAPS} target="_blank" rel="noreferrer">{t.visit.route}</a></div>
        <div className="map" />
      </div></section>

      <section><div className="wrap">
        <div className="head"><h2>@livaboutiquevienna</h2><a className="link" href="https://www.instagram.com/livaboutiquevienna/" target="_blank" rel="noreferrer">{t.insta}</a></div>
        <div className="insta">{["Dg1tX9gtnNe","Dg1vkEhs-HB","DeBTmPwsnzo","Dg1tSQjt6-Q","Dg1vqWtMnWw","Dg1sLCXN8vC"].map((id) => <a key={id} className="ph has" href="https://www.instagram.com/livaboutiquevienna/" target="_blank" rel="noreferrer"><img src={`/ig/${id}.jpg`} alt="" loading="lazy" /></a>)}</div>
      </div></section>
    </>
  );
}
