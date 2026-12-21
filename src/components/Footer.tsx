import Link from "next/link";
import { getDict } from "@/data/i18n-dict";
import { localizedPath, type Locale, marrakechPath, merzougaPath, errachidiaPath, oneWayPath, faqPath, conditionsPath, contactPath, blogPath } from "@/lib/i18n";

export default function Footer({ locale = "fr" as Locale }: { locale?: Locale }) {
 const t = getDict(locale);
 const lp = (p: string) => localizedPath(p, locale);

 return (
 <footer className="bg-[var(--blue)] text-white pt-12 pb-6 px-4 md:px-10">
 <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10 mb-8">
 <div>
 <h3 className="font-bold text-lg mb-3">Fadma Hsayn Cars</h3>
 <p className="text-sm text-white/80 leading-relaxed">{t.footer.desc}</p>
 <p className="text-sm mt-3 text-white/90">{t.common.agencyMerzouga}</p>
 </div>
 <div>
 <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">{t.footer.quickLinks}</h4>
 <ul className="space-y-2 text-sm text-white/80">
 <li><Link href={lp("/")} className="hover:text-white">{t.nav.home}</Link></li>
 <li><Link href={marrakechPath(locale)} className="hover:text-white">{t.nav.marrakech}</Link></li>
 <li><Link href={merzougaPath(locale)} className="hover:text-white">{t.nav.merzouga}</Link></li>
 <li><Link href={errachidiaPath(locale)} className="hover:text-white">{t.nav.errachidia}</Link></li>
 <li><Link href={oneWayPath(locale)} className="hover:text-white">{t.nav.oneWay}</Link></li>
 <li><Link href={blogPath(locale)} className="hover:text-white">{t.nav.blog}</Link></li>
 <li><Link href={faqPath(locale)} className="hover:text-white">{t.nav.faq}</Link></li>
 <li><Link href={contactPath(locale)} className="hover:text-white">{t.nav.contact}</Link></li>
 </ul>
 </div>
 <div>
 <h4 className="font-bold mb-3 text-sm uppercase tracking-wide">{t.footer.services}</h4>
 <ul className="space-y-2 text-sm text-white/80">
 <li><Link href={marrakechPath(locale)} className="hover:text-white">{t.common.deliveryMarrakech}</Link></li>
 <li><Link href={errachidiaPath(locale)} className="hover:text-white">{t.common.deliveryErrachidia}</Link></li>
 <li><Link href={conditionsPath(locale)} className="hover:text-white">{t.nav.conditions}</Link></li>
 </ul>
 <p className="mt-4 text-sm">
 <a href="https://wa.me/212768254033" className="hover:underline">WhatsApp: +212 7 68 25 40 33</a>
 </p>
 </div>
 </div>
 <div className="border-t border-white/20 pt-4 text-center text-xs text-white/60">
 © 2026 Fadma Hsayn Cars. {t.footer.rights}
 </div>
 </footer>
 );
}
