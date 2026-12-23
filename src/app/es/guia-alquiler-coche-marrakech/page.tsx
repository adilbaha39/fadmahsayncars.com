import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { pageMetadata } from "@/lib/seo";
import Icon from "@/components/Icon";

const PAGE_URL = "https://www.fadmahsayncars.com/es/guia-alquiler-coche-marrakech";
const TITLE = "Alquiler de coches en Marrakech: precios, documentos y consejos";
const DESCRIPTION =
  "Precios de alquiler de coches en Marrakech desde 300 MAD/día, documentos necesarios, fianza de 20.000 MAD, seguro y consejos antes de reservar con Fadma Hsayn Cars.";

export const metadata: Metadata = pageMetadata({
  locale: "es",
  path: "/guia-alquiler-coche-marrakech",
  title: TITLE,
  description: DESCRIPTION,
  image: "/images/location-voiture-aeroport-maroc.webp",
});

const priceRows = [
  { cat: "Económicos", price: "300 MAD/día", models: "Dacia Sandero, Dacia Logan, Dacia Sandero Stepway, Renault Clio 5 (manual y automático)" },
  { cat: "Compactos", price: "350 MAD/día", models: "Hyundai Accent, Hyundai Grand i10" },
  { cat: "Versátiles y familiares", price: "400 MAD/día", models: "Dacia Duster, Hyundai Accent automático, Dacia Jogger (7 plazas)" },
  { cat: "SUV y automáticos", price: "450 MAD/día", models: "Hyundai Creta, Haval, Dacia Duster automático" },
  { cat: "SUV premium", price: "600 MAD/día", models: "Hyundai Tucson" },
];

const faqItems = [
  { q: "¿Cuánto cuesta alquilar un coche en Marrakech?", a: "Los precios de Fadma Hsayn Cars van desde 300 MAD por día, según el modelo. Los SUV y los automáticos tienen tarifas más altas." },
  { q: "¿Qué documentos necesito?", a: "Un permiso de conducir válido con al menos 2 años de antigüedad. Los extranjeros pueden usar su permiso nacional, y también necesita un documento de identidad o pasaporte." },
  { q: "¿Cuánto es la fianza?", a: "La fianza es de 20.000 MAD. Se puede pagar en efectivo, con cheque o con tarjeta, y se devuelve al final del alquiler si no hay daños." },
  { q: "¿El seguro está incluido?", a: "Sí, el seguro está incluido en el precio, y el kilometraje es ilimitado según las condiciones del contrato." },
  { q: "¿Puedo cancelar mi reserva?", a: "Sí. La cancelación es gratuita hasta 48 horas antes de la recogida." },
  { q: "¿Entregan el coche en el aeropuerto de Marrakech?", a: "Sí, ofrecemos entrega en el aeropuerto de Marrakech Menara. El coste de la entrega se confirma por WhatsApp según la fecha y el lugar." },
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
    inLanguage: "es",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Navbar locale="es" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mt-[70px]">
        <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4 md:px-10">
          <div className="max-w-4xl mx-auto">
            <Breadcrumb items={[
              { name: "Inicio", url: "https://www.fadmahsayncars.com/es" },
              { name: "Guía alquiler en Marrakech", url: PAGE_URL },
            ]} />
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{TITLE}</h1>
            <p className="text-lg text-white/90 max-w-2xl">Todo lo que necesita saber antes de alquilar un coche en Marrakech: precios, documentos, fianza, seguro y cómo reservar.</p>
          </div>
        </section>

        <article className="py-16 px-4 md:px-10 max-w-3xl mx-auto text-gray-700 space-y-5 leading-relaxed">
          <div className="mb-8">
            <img src="/images/location-voiture-aeroport-maroc.webp" alt="Alquiler de coches en Marrakech" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg" />
          </div>

          <p>
            Alquilar un coche en Marrakech le permite moverse a su ritmo, visitar la ciudad y salir hacia el Atlas, Ouarzazate o el desierto sin depender de horarios. Pero antes de reservar conviene tener claros los precios, los documentos que pide la agencia y las condiciones de la fianza y del seguro. Esta guía reúne todo eso en un solo lugar.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Cuánto cuesta alquilar un coche en Marrakech</h2>
          <p>
            Con Fadma Hsayn Cars, el precio depende del modelo y se expresa por día. Las tarifas empiezan en 300 MAD por día y llegan hasta 600 MAD por día para los modelos más grandes. Estos son los precios de referencia por categoría:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-xl overflow-hidden">
              <thead className="bg-gray-50 text-[var(--blue)]">
                <tr>
                  <th className="text-left p-3">Categoría</th>
                  <th className="text-left p-3">Precio</th>
                  <th className="text-left p-3">Modelos</th>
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
            Si viaja en temporada alta o necesita el coche varios días, pida presupuesto por WhatsApp. Le indicaremos el precio exacto para sus fechas.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Qué incluye el precio</h2>
          <p>
            El seguro está incluido en el alquiler y el kilometraje es ilimitado, así que puede recorrer Marruecos sin preocuparse por la distancia. Además, la cancelación es gratuita hasta 48 horas antes de la recogida. Lo que puede variar es el coste de la entrega en un lugar concreto, que se confirma al pedir presupuesto.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Fianza y forma de pago</h2>
          <p>
            La fianza es de 20.000 MAD. Puede pagarla en efectivo, con cheque o con tarjeta bancaria. Se devuelve al final del alquiler si el coche no presenta daños. Conviene revisar el vehículo con el agente antes de salir y comprobar que cualquier marca o golpe quede anotado.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Documentos necesarios</h2>
          <p>
            Para alquilar un coche necesita un permiso de conducir válido con al menos 2 años de antigüedad. Los extranjeros pueden usar su permiso nacional. Si tiene dudas sobre su caso concreto, escríbanos por WhatsApp antes de reservar.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Qué coche elegir en Marrakech</h2>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Ciudad y carretera asfaltada</h3>
          <p>
            Para moverse dentro de Marrakech y hacer excursiones por carreteras asfaltadas, un coche económico como el Dacia Sandero, el Renault Clio 5 o el Hyundai Accent es cómodo y fácil de aparcar. Si viaja solo o en pareja con poco equipaje, es la opción más práctica.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Familias y equipaje</h3>
          <p>
            Para cuatro personas con maletas, el Dacia Duster o el Dacia Jogger de 7 plazas ofrecen más espacio. Si la ruta incluye el Atlas o se dirige al sur, un SUV con más altura libre, como el Hyundai Creta o el Hyundai Tucson, le dará más tranquilidad.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">Automático o manual</h3>
          <p>
            Si no está acostumbrado a cambiar de marcha en tráfico denso, elija un automático. Tenemos el Clio 5 automático, el Accent automático y el Duster automático. Son más caros que la versión manual, pero reducen el cansancio en la ciudad.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Entrega en el aeropuerto y en la ciudad</h2>
          <p>
            Podemos entregar el coche en el aeropuerto de Marrakech Menara o en el centro de la ciudad, para que no tenga que buscar la agencia a su llegada. Si llega tarde o con un vuelo que cambia de hora, avísenos por WhatsApp con su número de vuelo. El coste de la entrega se confirma en el presupuesto.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Consejos para conducir en Marrakech</h2>
          <p>
            El tráfico en el centro puede ser intenso, sobre todo en horas punta y cerca de la medina. Antes de salir, planifique la ruta con un mapa en el móvil. Aparcar en las calles estrechas de la medina es complicado, así que conviene dejar el coche en un parking y seguir a pie. Para viajes largos, haga pausas, reposte en ciudades grandes y evite conducir de noche en carreteras de montaña.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Cómo reservar con Fadma Hsayn Cars</h2>
          <p>
            Reservar es sencillo. Escríbanos por WhatsApp, disponible 24 horas al día y 7 días a la semana, y envíe la información siguiente para recibir un presupuesto claro:
          </p>
          <ul className="list-disc ps-6 space-y-1">
            <li>fechas de alquiler y hora de recogida</li>
            <li>lugar de recogida y lugar de devolución</li>
            <li>número de pasajeros y de maletas</li>
            <li>modelo deseado o presupuesto</li>
          </ul>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.q} className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white">
                <h3 className="text-lg font-semibold text-[var(--blue)]">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white rounded-2xl text-center">
            <h2 className="text-2xl font-extrabold mb-3">¿Listo para alquilar un coche en Marrakech?</h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">Pida su presupuesto por WhatsApp o revise nuestras páginas para más detalles.</p>
            <a href="https://wa.me/212768254033" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[var(--red)] text-white font-bold px-8 py-3 rounded-lg">
              Pedir presupuesto por WhatsApp <Icon name="whatsapp" className="text-xl" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
              <Link href="/es/alquiler-coche-marrakech" className="underline">Alquiler de coche en Marrakech</Link>
              <Link href="/es/condiciones-alquiler" className="underline">Condiciones de alquiler</Link>
              <Link href="/es/preguntas-frecuentes-alquiler" className="underline">Preguntas frecuentes</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer locale="es" />
    </>
  );
}
