import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { pageMetadata } from "@/lib/seo";
import Icon from "@/components/Icon";

const PAGE_URL = "https://www.fadmahsayncars.com/en/car-rental-marrakech-guide";
const TITLE = "Car Rental in Marrakech: Prices, Documents & Tips";
const DESCRIPTION =
  "Car rental in Marrakech from 300 MAD per day. Required documents, 20,000 MAD deposit, insurance, cancellation policy and tips before you book with Fadma Hsayn Cars.";

export const metadata: Metadata = pageMetadata({
  locale: "en",
  path: "/car-rental-marrakech-guide",
  title: TITLE,
  description: DESCRIPTION,
  image: "/images/location-voiture-aeroport-maroc.webp",
});

const priceRows = [
  { cat: "Economy", price: "300 MAD/day", models: "Dacia Sandero, Dacia Logan, Dacia Sandero Stepway, Renault Clio 5 (manual and automatic)" },
  { cat: "Compact", price: "350 MAD/day", models: "Hyundai Accent, Hyundai Grand i10" },
  { cat: "Versatile and family", price: "400 MAD/day", models: "Dacia Duster, Hyundai Accent automatic, Dacia Jogger (7 seats)" },
  { cat: "SUV and automatic", price: "450 MAD/day", models: "Hyundai Creta, Haval, Dacia Duster automatic" },
  { cat: "Premium SUV", price: "600 MAD/day", models: "Hyundai Tucson" },
];

const faqItems = [
  { q: "How much does car rental in Marrakech cost?", a: "Prices with Fadma Hsayn Cars start at 300 MAD per day, depending on the model. SUVs and automatic cars cost more." },
  { q: "What documents do I need?", a: "A driving licence valid for at least 2 years. Foreign visitors can use their national licence, and you also need an ID card or passport." },
  { q: "How much is the deposit?", a: "The deposit is 20,000 MAD. You can pay in cash, by cheque or by card, and it is returned at the end of the rental if there is no damage." },
  { q: "Is insurance included?", a: "Yes, insurance is included in the price, and mileage is unlimited according to the terms of the contract." },
  { q: "Can I cancel my booking?", a: "Yes. Cancellation is free up to 48 hours before pick-up." },
  { q: "Do you deliver the car to Marrakech airport?", a: "Yes, we deliver to Marrakech Menara airport. The delivery fee is confirmed on WhatsApp depending on the date and location." },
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
    inLanguage: "en",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Navbar locale="en" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mt-[70px]">
        <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4 md:px-10">
          <div className="max-w-4xl mx-auto">
            <Breadcrumb items={[
              { name: "Home", url: "https://www.fadmahsayncars.com/en" },
              { name: "Marrakech car rental guide", url: PAGE_URL },
            ]} />
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{TITLE}</h1>
            <p className="text-lg text-white/90 max-w-2xl">Everything you need to know before renting a car in Marrakech: prices, documents, deposit, insurance and how to book.</p>
          </div>
        </section>

        <article className="py-16 px-4 md:px-10 max-w-3xl mx-auto text-gray-700 space-y-5 leading-relaxed">
          <div className="mb-8">
            <img src="/images/location-voiture-aeroport-maroc.webp" alt="Car rental in Marrakech" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg" />
          </div>

          <p>
            Renting a car in Marrakech gives you the freedom to explore the city and head out toward the Atlas Mountains, Ouarzazate or the desert without relying on fixed schedules. Before you book, it helps to know the prices, the documents the agency asks for, and how the deposit and insurance work. This guide brings all of that together in one place.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">How much does car rental in Marrakech cost?</h2>
          <p>
            With Fadma Hsayn Cars, the price depends on the model and is charged per day. Rates start at 300 MAD per day and go up to 600 MAD per day for the largest models. These are the reference prices by category:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-xl overflow-hidden">
              <thead className="bg-gray-50 text-[var(--blue)]">
                <tr>
                  <th className="text-left p-3">Category</th>
                  <th className="text-left p-3">Price</th>
                  <th className="text-left p-3">Models</th>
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
            Travelling in high season or need the car for several days? Ask us for a quote on WhatsApp and we will confirm the exact price for your dates.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">What the price includes</h2>
          <p>
            Insurance is included in the rental, and mileage is unlimited according to the terms of the contract, so you can explore Morocco without counting kilometres. Cancellation is free up to 48 hours before pick-up. What can vary is the cost of delivery to a specific location, which is confirmed when you request a quote.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Deposit and payment</h2>
          <p>
            The deposit is 20,000 MAD. You can pay it in cash, by cheque or by bank card. It is returned at the end of the rental if the car has no damage. Check the vehicle with the agent before you leave and make sure any scratch or mark is noted on the rental document.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Documents you need</h2>
          <p>
            You need a driving licence valid for at least 2 years. Foreign visitors can use their national licence, and you also need an ID card or passport. If your situation is unusual, contact us on WhatsApp before booking.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Which car to choose in Marrakech</h2>
          <h3 className="text-lg font-semibold text-[var(--blue)]">City driving and paved roads</h3>
          <p>
            For getting around the city and short trips on paved roads, an economy car such as the Dacia Sandero, Renault Clio 5 or Hyundai Accent is comfortable and easy to park. If you travel alone or as a couple with light luggage, it is the most practical choice.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Families and luggage</h3>
          <p>
            For four people with suitcases, the Dacia Duster or the 7-seat Dacia Jogger offers more space. If your route goes into the Atlas or further south, an SUV with more ground clearance, such as the Hyundai Creta or Hyundai Tucson, gives you extra confidence.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Automatic or manual</h3>
          <p>
            If you are not used to changing gears in heavy traffic, choose an automatic. We have the Clio 5 automatic, the Accent automatic and the Duster automatic. They cost more than the manual versions, but they reduce fatigue in the city.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Delivery to the airport and the city</h2>
          <p>
            We can deliver the car to Marrakech Menara airport or to the city centre, so you do not have to look for a rental desk when you land. If your flight is delayed or changes time, send us your flight number on WhatsApp. The delivery fee is confirmed in your quote.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Driving tips for Marrakech</h2>
          <p>
            Traffic in the centre can be heavy, especially at rush hour and near the medina. Before you leave, plan your route on a map app on your phone. Parking in the narrow streets of the medina is difficult, so it is often easier to leave the car in a car park and walk. On long trips, take breaks, refuel in larger towns and avoid driving at night on mountain roads.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">How to book with Fadma Hsayn Cars</h2>
          <p>
            Booking is simple. Message us on WhatsApp, available 24 hours a day and 7 days a week, and include the following:
          </p>
          <ul className="list-disc ps-6 space-y-1">
            <li>rental dates and pick-up time</li>
            <li>pick-up and return locations</li>
            <li>number of passengers and bags</li>
            <li>preferred model or budget</li>
          </ul>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Frequently asked questions</h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.q} className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white">
                <h3 className="text-lg font-semibold text-[var(--blue)]">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white rounded-2xl text-center">
            <h2 className="text-2xl font-extrabold mb-3">Ready to rent a car in Marrakech?</h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">Request your quote on WhatsApp, or explore our pages for more details.</p>
            <a href="https://wa.me/212768254033" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[var(--red)] text-white font-bold px-8 py-3 rounded-lg">
              Request a quote on WhatsApp <Icon name="whatsapp" className="text-xl" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
              <Link href="/en/car-rental-marrakech" className="underline">Car rental Marrakech</Link>
              <Link href="/en/rental-terms" className="underline">Rental terms</Link>
              <Link href="/en/car-rental-faq" className="underline">FAQ</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer locale="en" />
    </>
  );
}
