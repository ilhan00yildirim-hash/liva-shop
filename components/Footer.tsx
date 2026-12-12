import Link from "next/link";
import type { Dict, Locale } from "@/lib/i18n";

export default function Footer({ locale, t }: { locale: Locale; t: Dict }) {
  const L = (p: string) => `/${locale}${p}`;
  return (
    <footer>
      <div className="wrap">
        <div className="fcols">
          <div>
            <div className="logo" style={{ justifyContent: "flex-start", fontSize: 24 }}>
              <span className="wm">LIVA<span className="b">Boutique</span><small>VIENNA</small></span>
            </div>
            <p style={{ marginTop: 16 }}>Favoritenstraße 142, 1100 Wien<br />Mo–Fr 9–19 · Sa 9–18</p>
          </div>
          <div><h4>{t.footer.shop}</h4><ul>
            <li><Link href={L("/shop?k=abiye")}>{t.cats.abiye}</Link></li>
            <li><Link href={L("/shop?k=sets")}>{t.cats.sets}</Link></li>
            <li><Link href={L("/shop?k=coats")}>{t.cats.coats}</Link></li>
          </ul></div>
          <div><h4>{t.footer.service}</h4><ul>
            <li><Link href={L("/rechtliches/versand")}>{t.footer.shipping}</Link></li>
            <li><Link href={L("/rechtliches/widerruf")}>{t.footer.returns}</Link></li>
            <li><a href="https://www.instagram.com/livaboutiquevienna/" target="_blank" rel="noreferrer">Instagram</a></li>
          </ul></div>
          <div><h4>{t.footer.legal}</h4><ul>
            <li><Link href={L("/rechtliches/impressum")}>{t.footer.imprint}</Link></li>
            <li><Link href={L("/rechtliches/datenschutz")}>{t.footer.privacy}</Link></li>
            <li><Link href={L("/rechtliches/agb")}>{t.footer.terms}</Link></li>
            <li><Link href={L("/rechtliches/widerruf")}>{t.footer.withdrawal}</Link></li>
          </ul></div>
        </div>
        <div className="legal"><span>© {new Date().getFullYear()} LIVA Boutique Vienna</span><span>Deutsch · Türkçe · English</span></div>
      </div>
    </footer>
  );
}
