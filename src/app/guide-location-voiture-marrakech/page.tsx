import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { pageMetadata } from "@/lib/seo";
import Icon from "@/components/Icon";

const PAGE_URL = "https://www.fadmahsayncars.com/guide-location-voiture-marrakech";
const TITLE = "Location de voiture à Marrakech : prix, documents et conseils";
const DESCRIPTION =
  "Location de voiture à Marrakech dès 300 MAD par jour. Documents requis, caution de 20 000 MAD, assurance, annulation et conseils avant de réserver avec Fadma Hsayn Cars.";

export const metadata: Metadata = pageMetadata({
  locale: "fr",
  path: "/guide-location-voiture-marrakech",
  title: TITLE,
  description: DESCRIPTION,
  image: "/images/location-voiture-aeroport-maroc.webp",
});

const priceRows = [
  { cat: "Économique", price: "300 MAD/jour", models: "Dacia Sandero, Dacia Logan, Dacia Sandero Stepway, Renault Clio 5 (manuelle et automatique)" },
  { cat: "Compacte", price: "350 MAD/jour", models: "Hyundai Accent, Hyundai Grand i10" },
  { cat: "Polyvalente et familiale", price: "400 MAD/jour", models: "Dacia Duster, Hyundai Accent automatique, Dacia Jogger (7 places)" },
  { cat: "SUV et automatique", price: "450 MAD/jour", models: "Hyundai Creta, Haval, Dacia Duster automatique" },
  { cat: "SUV haut de gamme", price: "600 MAD/jour", models: "Hyundai Tucson" },
];

const faqItems = [
  { q: "Combien coûte une location de voiture à Marrakech ?", a: "Chez Fadma Hsayn Cars, les tarifs commencent à 300 MAD par jour, selon le modèle. Les SUV et les automatiques sont plus chers." },
  { q: "Quels documents faut-il ?", a: "Un permis de conduire valide depuis au moins 2 ans. Les visiteurs étrangers peuvent utiliser leur permis national, et il faut aussi une pièce d'identité ou un passeport." },
  { q: "Quel est le montant de la caution ?", a: "La caution est de 20 000 MAD. Elle peut être versée en espèces, par chèque ou par carte bancaire, et elle est restituée à la fin de la location s'il n'y a aucun dommage." },
  { q: "L'assurance est-elle incluse ?", a: "Oui, l'assurance est incluse dans le tarif, et le kilométrage est illimité selon les conditions du contrat." },
  { q: "Puis-je annuler ma réservation ?", a: "Oui. L'annulation est gratuite jusqu'à 48 heures avant la prise en charge." },
  { q: "Livrez-vous la voiture à l'aéroport de Marrakech ?", a: "Oui, nous livrons à l'aéroport de Marrakech Menara. Le coût de la livraison est confirmé sur WhatsApp selon la date et le lieu." },
];

export default function Page() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: TITLE,
    description: DESCRIPTION,
    image: "https://www.fadmahsayncars.com/images/location-voiture-aeroport-maroc.webp",
    author: { "@type": "Organization", name: "Fadma Hsayn Cars" },
    publisher: { "@type": "Organization", name: "Fadma Hsayn Cars", logo: { "@type": "ImageObject", url: "https://www.fadmahsayncars.com/images/logo-fadma-hsayn-cars.webp" } },
    mainEntityOfPage: PAGE_URL,
    inLanguage: "fr",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Navbar locale="fr" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mt-[70px]">
        <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4 md:px-10">
          <div className="max-w-4xl mx-auto">
            <Breadcrumb items={[
              { name: "Accueil", url: "https://www.fadmahsayncars.com/" },
              { name: "Guide location à Marrakech", url: PAGE_URL },
            ]} />
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{TITLE}</h1>
            <p className="text-lg text-white/90 max-w-2xl">Tout ce qu'il faut savoir avant de louer une voiture à Marrakech : tarifs, documents, caution, assurance et réservation.</p>
          </div>
        </section>

        <article className="py-16 px-4 md:px-10 max-w-3xl mx-auto text-gray-700 space-y-5 leading-relaxed">
          <div className="mb-8">
            <img src="/images/location-voiture-aeroport-maroc.webp" alt="Location de voiture à Marrakech" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg" />
          </div>

          <p>
            Louer une voiture à Marrakech vous permet de visiter la ville à votre rythme et de partir vers l'Atlas, Ouarzazate ou le désert sans dépendre des horaires de transport. Avant de réserver, il est utile de connaître les tarifs, les documents demandés par l'agence et le fonctionnement de la caution et de l'assurance. Ce guide regroupe tout cela en un seul endroit.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Combien coûte une location de voiture à Marrakech ?</h2>
          <p>
            Chez Fadma Hsayn Cars, le tarif dépend du modèle et se calcule par jour. Les prix commencent à 300 MAD par jour et atteignent 600 MAD par jour pour les plus grands modèles. Voici les tarifs de référence par catégorie :
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-xl overflow-hidden">
              <thead className="bg-gray-50 text-[var(--blue)]">
                <tr>
                  <th className="text-left p-3">Catégorie</th>
                  <th className="text-left p-3">Prix</th>
                  <th className="text-left p-3">Modèles</th>
                </tr>
              </thead>
              <tbody>
                {priceRows.map((r) => (
                  <tr key={r.cat} className="border-t">
                    <td className="p-3 font-semibold">{r.cat}</td>
                    <td className="p-3 whitespace-nowrap">{r.price}</td>
                    <td className="p-3">{r.models}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>
            Vous voyagez en haute saison ou vous avez besoin du véhicule pour plusieurs jours ? Demandez-nous un devis sur WhatsApp, nous vous confirmerons le prix exact pour vos dates.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Ce que comprend le tarif</h2>
          <p>
            L'assurance est incluse dans la location et le kilométrage est illimité selon les conditions du contrat, pour que vous puissiez découvrir le Maroc sans compter les kilomètres. L'annulation est gratuite jusqu'à 48 heures avant la prise en charge. Le coût de la livraison vers un lieu précis peut varier : il est confirmé avec votre devis.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Caution et paiement</h2>
          <p>
            La caution est de 20 000 MAD. Vous pouvez la régler en espèces, par chèque ou par carte bancaire. Elle est restituée à la fin de la location si le véhicule ne présente aucun dommage. Vérifiez la voiture avec l'agent avant de partir et assurez-vous que toute rayure ou marque est notée sur le document de location.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Documents nécessaires</h2>
          <p>
            Il vous faut un permis de conduire valide depuis au moins 2 ans. Les visiteurs étrangers peuvent utiliser leur permis national, et il faut aussi une pièce d'identité ou un passeport. Si votre situation est particulière, contactez-nous sur WhatsApp avant de réserver.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Quel véhicule choisir à Marrakech</h2>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Ville et routes goudronnées</h3>
          <p>
            Pour circuler en ville et faire de courtes excursions sur routes goudronnées, une voiture économique comme la Dacia Sandero, la Renault Clio 5 ou la Hyundai Accent est confortable et facile à garer. Si vous voyagez seul ou en couple avec peu de bagages, c'est le choix le plus pratique.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Familles et bagages</h3>
          <p>
            Pour quatre personnes avec valises, la Dacia Duster ou la Dacia Jogger 7 places offrent plus d'espace. Si votre itinéraire passe par l'Atlas ou descend vers le sud, un SUV avec plus de garde au sol, comme la Hyundai Creta ou la Hyundai Tucson, vous donnera plus de confort.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Automatique ou manuelle</h3>
          <p>
            Si vous n'êtes pas habitué à changer de vitesse dans la circulation dense, optez pour une automatique. Nous proposons la Clio 5 automatique, l'Accent automatique et le Duster automatique. Elles coûtent plus cher que les versions manuelles, mais réduisent la fatigue en ville.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Livraison à l'aéroport et en ville</h2>
          <p>
            Nous pouvons livrer la voiture à l'aéroport de Marrakech Menara ou au centre-ville, pour que vous n'ayez pas à chercher une agence à votre arrivée. Si votre vol est retardé ou change d'horaire, envoyez-nous votre numéro de vol sur WhatsApp. Le coût de la livraison est précisé dans votre devis.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Conseils de conduite à Marrakech</h2>
          <p>
            La circulation au centre peut être dense, surtout aux heures de pointe et près de la médina. Avant de partir, préparez votre itinéraire sur une application de cartes. Le stationnement dans les ruelles étroites de la médina est difficile, il est souvent plus simple de laisser la voiture dans un parking et de continuer à pied. Pour les longs trajets, faites des pauses, faites le plein dans les grandes villes et évitez de conduire de nuit sur les routes de montagne.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Comment réserver avec Fadma Hsayn Cars</h2>
          <p>
            La réservation est simple. Écrivez-nous sur WhatsApp, disponible 24 heures sur 24 et 7 jours sur 7, en indiquant :
          </p>
          <ul className="list-disc ps-6 space-y-1">
            <li>les dates de location et l'heure de prise en charge</li>
            <li>le lieu de prise en charge et le lieu de restitution</li>
            <li>le nombre de passagers et de bagages</li>
            <li>le modèle souhaité ou votre budget</li>
          </ul>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Questions fréquentes</h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.q} className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white">
                <h3 className="text-lg font-semibold text-[var(--blue)]">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white rounded-2xl text-center">
            <h2 className="text-2xl font-extrabold mb-3">Prêt à louer une voiture à Marrakech ?</h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">Demandez votre devis sur WhatsApp, ou consultez nos pages pour plus de détails.</p>
            <a href="https://wa.me/212768254033" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[var(--red)] text-white font-bold px-8 py-3 rounded-lg">
              Demander un devis sur WhatsApp <Icon name="whatsapp" className="text-xl" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
              <Link href="/location-voiture-marrakech" className="underline">Location voiture Marrakech</Link>
              <Link href="/conditions" className="underline">Conditions de location</Link>
              <Link href="/faq" className="underline">FAQ</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer locale="fr" />
    </>
  );
}
