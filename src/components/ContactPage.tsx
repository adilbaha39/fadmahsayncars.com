import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDict } from "@/data/i18n-dict";
import {localizedPath, type Locale, marrakechPath, merzougaPath, errachidiaPath, faqPath, conditionsPath } from "@/lib/i18n";
import Link from "next/link";
import Icon from "@/components/Icon";

const copy: Record<Locale, { title: string; intro: string; agenciesTitle: string; hours: string }> = {
 fr: {
 title: "Contactez-nous",
 intro: "Une question, une réservation ou un devis ? Réponse rapide sur WhatsApp.",
 agenciesTitle: "Nos agences",
 hours: "Service disponible 24h/24, 7j/7 — réponse rapide sur WhatsApp",
 },
 en: {
 title: "Contact us",
 intro: "A question, a booking or a quote? Quick reply on WhatsApp.",
 agenciesTitle: "Our locations",
 hours: "Service available 24/7 — quick reply on WhatsApp",
 },
 ar: {
 title: "اتصل بنا",
 intro: "سؤال، حجز أو عرض سعر؟ رد سريع عبر واتساب.",
 agenciesTitle: "مواقعنا",
 hours: "الخدمة متاحة 24/24 و7/7 — رد سريع عبر واتساب",
 },
 es: {
 title: "Contacto",
 intro: "¿Una pregunta, una reserva o un presupuesto? Respuesta rápida por WhatsApp.",
 agenciesTitle: "Nuestras ubicaciones",
 hours: "Servicio disponible 24h al día, 7 días — respuesta rápida por WhatsApp",
 },
};

const seoCopy: Record<Locale, { h2: string; p1: string; p2: string; listTitle: string; items: string[]; stepsTitle: string; steps: { t: string; d: string }[]; whyTitle: string; why: { t: string; d: string }[]; whereTitle: string; whereP: string; linksTitle: string; linksP: string; faqLink: string; condLink: string }> = {
  fr: {
    h2: "Contactez Fadma Hsayn Cars pour votre location de voiture à Marrakech",
    p1: "Pour réserver, envoyez-nous sur WhatsApp vos dates, votre lieu de prise en charge et le type de véhicule souhaité. Nous vous répondons avec une proposition claire et un devis précis.",
    p2: "Nous livrons votre véhicule à l'aéroport de Marrakech ou en centre-ville, et nous proposons aussi la location aller simple de Marrakech ou Errachidia vers Merzouga. Notre service est disponible 24h/24 et 7j/7.",
    listTitle: "Pour un devis rapide, indiquez-nous :",
    items: ["les dates de location et l'heure de prise en charge", "le lieu de prise en charge et le lieu de restitution", "le nombre de passagers et de bagages", "le modèle souhaité, ou votre budget"],
    stepsTitle: "Comment réserver en 3 étapes",
    steps: [{ t: "Envoyez votre demande", d: "Sur WhatsApp, indiquez vos dates, le lieu de prise en charge et le modèle souhaité." }, { t: "Recevez votre devis", d: "Nous vous répondons avec un prix précis, les conditions et les frais éventuels de livraison." }, { t: "Confirmez et roulez", d: "Une fois le devis accepté, nous confirmons la réservation et organisons la remise des clés." }],
    whyTitle: "Pourquoi choisir Fadma Hsayn Cars",
    why: [{ t: "Disponible 24h/24, 7j/7", d: "Un message à n'importe quelle heure, y compris le week-end, et une réponse rapide sur WhatsApp." }, { t: "Livraison à l'aéroport et en ville", d: "Nous livrons à l'aéroport de Marrakech et en centre-ville, pour éviter les déplacements." }, { t: "Conditions expliquées à l'avance", d: "La caution, l'assurance et le kilométrage vous sont expliqués avant la réservation." }, { t: "Retour à Merzouga possible", d: "Pour vos voyages vers le désert, la location aller simple depuis Marrakech ou Errachidia est disponible selon les dates." }],
    whereTitle: "Nos zones de service",
    whereP: "Nous louons à Marrakech (aéroport et centre-ville), à Errachidia (aéroport) et à Merzouga, au cœur du désert près d'Erg Chebbi. Les tarifs et les options de livraison dépendent de la ville et des dates.",
    linksTitle: "Avant de réserver",
    linksP: "Consultez nos questions fréquentes et nos conditions de location pour connaître les documents demandés, la caution et l'assurance.",
    faqLink: "Questions fréquentes",
    condLink: "Conditions de location",
  },
  en: {
    h2: "Contact Fadma Hsayn Cars for your car rental in Marrakech",
    p1: "To book, send us your dates, pick-up location and the type of vehicle you want on WhatsApp. We reply with a clear proposal and an exact quote.",
    p2: "We deliver your vehicle to Marrakech airport or to the city centre, and we also offer one-way rentals from Marrakech or Errachidia to Merzouga. Our service is available 24/7.",
    listTitle: "For a quick quote, tell us:",
    items: ["rental dates and pick-up time", "pick-up and return locations", "number of passengers and bags", "preferred model or budget"],
    stepsTitle: "How to book in 3 steps",
    steps: [{ t: "Send your request", d: "On WhatsApp, share your dates, pick-up location and preferred vehicle." }, { t: "Get your quote", d: "We reply with an exact price, the conditions and any delivery fees." }, { t: "Confirm and drive", d: "Once you accept the quote, we confirm the booking and arrange the key handover." }],
    whyTitle: "Why choose Fadma Hsayn Cars",
    why: [{ t: "Available 24/7", d: "Message us at any time, including weekends, and get a quick reply on WhatsApp." }, { t: "Airport and city delivery", d: "We deliver to Marrakech airport and the city centre, so you do not have to travel to pick up." }, { t: "Conditions explained upfront", d: "Deposit, insurance and mileage are explained to you before you book." }, { t: "Return in Merzouga possible", d: "For desert trips, one-way rental from Marrakech or Errachidia is available depending on dates." }],
    whereTitle: "Where we rent",
    whereP: "We rent in Marrakech (airport and city centre), Errachidia (airport) and Merzouga, in the heart of the desert near Erg Chebbi. Prices and delivery options depend on the city and dates.",
    linksTitle: "Before you book",
    linksP: "Read our frequently asked questions and rental terms to learn about required documents, deposit and insurance.",
    faqLink: "Frequently asked questions",
    condLink: "Rental terms",
  },
  es: {
    h2: "Contacta con Fadma Hsayn Cars para tu alquiler de coche en Marrakech",
    p1: "Para reservar, envíanos por WhatsApp tus fechas, el lugar de recogida y el tipo de vehículo que deseas. Te respondemos con una propuesta clara y un presupuesto preciso.",
    p2: "Entregamos el vehículo en el aeropuerto de Marrakech o en el centro de la ciudad, y también ofrecemos alquiler solo ida desde Marrakech o Errachidia hacia Merzouga. Nuestro servicio está disponible 24 horas al día, 7 días a la semana.",
    listTitle: "Para un presupuesto rápido, indícanos:",
    items: ["fechas del alquiler y hora de recogida", "lugar de recogida y de devolución", "número de pasajeros y de maletas", "modelo deseado o presupuesto"],
    stepsTitle: "Cómo reservar en 3 pasos",
    steps: [{ t: "Envía tu solicitud", d: "Por WhatsApp, indícanos tus fechas, el lugar de recogida y el vehículo que prefieres." }, { t: "Recibe tu presupuesto", d: "Te respondemos con un precio exacto, las condiciones y los posibles gastos de entrega." }, { t: "Confirma y conduce", d: "Cuando aceptes el presupuesto, confirmamos la reserva y organizamos la entrega de llaves." }],
    whyTitle: "Por qué elegir Fadma Hsayn Cars",
    why: [{ t: "Disponible 24h al día, 7 días", d: "Escríbenos a cualquier hora, incluso los fines de semana, y recibe respuesta rápida por WhatsApp." }, { t: "Entrega en aeropuerto y ciudad", d: "Entregamos en el aeropuerto de Marrakech y en el centro, para que no tengas que desplazarte." }, { t: "Condiciones claras", d: "La fianza, el seguro y el kilometraje se explican antes de reservar." }, { t: "Devolución en Merzouga posible", d: "Para viajes al desierto, el alquiler solo ida desde Marrakech o Errachidia está disponible según las fechas." }],
    whereTitle: "Dónde alquilamos",
    whereP: "Alquilamos en Marrakech (aeropuerto y centro), en Errachidia (aeropuerto) y en Merzouga, en pleno desierto cerca de Erg Chebbi. Los precios y las opciones de entrega dependen de la ciudad y de las fechas.",
    linksTitle: "Antes de reservar",
    linksP: "Consulta nuestras preguntas frecuentes y las condiciones de alquiler para conocer los documentos, la fianza y el seguro.",
    faqLink: "Preguntas frecuentes",
    condLink: "Condiciones de alquiler",
  },
  ar: {
    h2: "تواصل مع Fadma Hsayn Cars لكراء السيارات في مراكش",
    p1: "باش تحجز، صيفط لينا على واتساب التواريخ ومكان الاستلام ونوع السيارة اللي بغيتي. كنجاوبوك بعرض واضح وثمن دقيق.",
    p2: "كنوصلو السيارة لمطار مراكش ولوسط المدينة، وكنعطيوك كذلك كراء باتجاه واحد من مراكش أو الرشيدية إلى مرزوكة. الخدمة متاحة 24 ساعة على 24 وطوال أيام الأسبوع.",
    listTitle: "باش نعطيوك ثمن بسرعة، قول لينا:",
    items: ["تواريخ الكراء ووقت الاستلام", "مكان الاستلام ومكان الإرجاع", "عدد المسافرين والأمتعة", "الموديل اللي بغيتي أو الميزانية"],
    stepsTitle: "كيفاش تحجز في 3 خطوات",
    steps: [{ t: "صيفط طلبك", d: "على واتساب، قول لينا التواريخ ومكان الاستلام والسيارة اللي بغيتي." }, { t: "توصل بالثمن", d: "كنجاوبوك بثمن دقيق والشروط وأي رسوم للتوصيل." }, { t: "أكد وسير", d: "ملي تقبل العرض، كنأكدو الحجز ونرتبو تسليم المفاتيح." }],
    whyTitle: "علاش تختار Fadma Hsayn Cars",
    why: [{ t: "متاحين 24/24 و7/7", d: "صيفط رسالة في أي وقت، حتى في نهاية الأسبوع، وتوصل برد سريع عبر واتساب." }, { t: "توصيل للمطار وللمدينة", d: "كنوصلو السيارة لمطار مراكش ولوسط المدينة، باش ما تضطرش تتنقل." }, { t: "شروط مشروحة مسبقا", d: "الوديعة والتأمين والكيلومترات كنشرحوها ليك قبل الحجز." }, { t: "إمكانية الإرجاع في مرزوكة", d: "للرحلات للصحراء، كراء باتجاه واحد من مراكش أو الرشيدية متاح حسب التواريخ." }],
    whereTitle: "فين كنكروا",
    whereP: "كنكروا في مراكش (المطار ووسط المدينة) والرشيدية (المطار) ومرزوكة، في قلب الصحراء قرب عرق الشبي. الأثمنة وخيارات التوصيل كتختلف حسب المدينة والتواريخ.",
    linksTitle: "قبل ما تحجز",
    linksP: "شوف الأسئلة الشائعة وشروط الكراء باش تعرف الوثائق المطلوبة والوديعة والتأمين.",
    faqLink: "الأسئلة الشائعة",
    condLink: "شروط الكراء",
  },
};

export default function ContactPage
({ locale }: { locale: Locale }) {
 const t = getDict(locale);
 const c = copy[locale];
 const seo = seoCopy[locale];
 const lp = (p: string) => localizedPath(p, locale);
 return (
 <>
 <Navbar locale={locale} />
 <main className="mt-[70px]">
 <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4 md:px-10">
 <div className="max-w-3xl mx-auto">
 <h1 className="text-3xl md:text-5xl font-extrabold mb-4">{c.title}</h1>
 <p className="text-white/90 text-lg">{c.intro}</p>
 </div>
 </section>
 <section className="py-16 px-4 md:px-10 max-w-3xl mx-auto">
 <div className="grid md:grid-cols-2 gap-8">
 <div className="space-y-6">
 <div className="flex gap-4 items-start p-4 border rounded-xl">
 <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-[#25D366] text-xl">
 <Icon name="whatsapp" className="" />
 </div>
 <div>
 <h2 className="font-bold text-[var(--blue)]">{t.contact.whatsapp}</h2>
 <a href="https://wa.me/212768254033" className="text-[var(--red)] font-semibold">+212 7 68 25 40 33</a>
 </div>
 </div>
 <div className="flex gap-4 items-start p-4 border rounded-xl">
 <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-[var(--blue)] text-xl">
 <Icon name="phone" className="" />
 </div>
 <div>
 <h2 className="font-bold text-[var(--blue)]">{t.contact.phone}</h2>
 <a href="tel:+212768254033" className="text-gray-700">+212 7 68 25 40 33</a>
 </div>
 </div>
 <div className="flex gap-4 items-start p-4 border rounded-xl">
 <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center text-[var(--red)] text-xl">
 <Icon name="envelope" className="" />
 </div>
 <div>
 <h2 className="font-bold text-[var(--blue)]">{t.contact.email}</h2>
 <a href="mailto:fadmahsayncarrs@gmail.com" className="text-gray-700 break-all">fadmahsayncarrs@gmail.com</a>
 </div>
 </div>
 <p className="text-sm text-gray-500">{c.hours}</p>
 </div>
 <div className="p-6 bg-[var(--gray-light)] rounded-2xl">
 <h2 className="font-bold text-[var(--blue)] text-xl mb-4">{c.agenciesTitle}</h2>
 <ul className="space-y-3 text-gray-700">
 <li>
 <Link href={merzougaPath(locale)} className="font-semibold text-[var(--red)] hover:underline">{t.nav.merzouga}</Link>
 <span className="block text-sm text-gray-500">{t.common.agencyMerzouga}</span>
 </li>
 <li>
 <Link href={marrakechPath(locale)} className="font-semibold text-[var(--red)] hover:underline">{t.nav.marrakech}</Link>
 <span className="block text-sm text-gray-500">{t.common.deliveryMarrakech}</span>
 </li>
 <li>
 <Link href={errachidiaPath(locale)} className="font-semibold text-[var(--red)] hover:underline">{t.nav.errachidia}</Link>
 <span className="block text-sm text-gray-500">{t.common.deliveryErrachidia}</span>
 </li>
 </ul>
 <a href="https://wa.me/212768254033" className="inline-block mt-6 bg-[var(--red)] text-white font-bold px-6 py-3 rounded-lg w-full text-center">
 {t.common.bookWhatsApp}
 </a>
 </div>
 </div>
 </section>
 <section className="pb-16 px-4 md:px-10 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-[var(--blue)] mb-4">{seo.h2}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{seo.p1}</p>
          <p className="text-gray-700 leading-relaxed mb-4">{seo.p2}</p>
          <p className="font-semibold text-[var(--blue)] mb-2">{seo.listTitle}</p>
          <ul className="list-disc ps-6 space-y-1 text-gray-700 mb-12">
            {seo.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <h2 className="text-2xl font-bold text-[var(--blue)] mb-6">{seo.stepsTitle}</h2>
          <ol className="space-y-5 mb-12">
            {seo.steps.map((st, i) => (
              <li key={st.t} className="flex gap-4 items-start">
                <span className="w-9 h-9 shrink-0 rounded-full bg-[var(--red)] text-white font-bold flex items-center justify-center">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-[var(--blue)]">{st.t}</h3>
                  <p className="text-gray-700 leading-relaxed">{st.d}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="text-2xl font-bold text-[var(--blue)] mb-6">{seo.whyTitle}</h2>
          <div className="grid md:grid-cols-2 gap-4 mb-12">
            {seo.why.map((w) => (
              <div key={w.t} className="p-5 border rounded-xl">
                <h3 className="font-bold text-[var(--blue)] mb-2">{w.t}</h3>
                <p className="text-gray-700 text-sm leading-relaxed">{w.d}</p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-bold text-[var(--blue)] mb-4">{seo.whereTitle}</h2>
          <p className="text-gray-700 leading-relaxed mb-12">{seo.whereP}</p>

          <h2 className="text-2xl font-bold text-[var(--blue)] mb-4">{seo.linksTitle}</h2>
          <p className="text-gray-700 leading-relaxed mb-4">{seo.linksP}</p>
          <div className="flex flex-wrap gap-3">
            <Link href={faqPath(locale)} className="px-5 py-2 rounded-lg border font-semibold text-[var(--red)] hover:underline">{seo.faqLink}</Link>
            <Link href={conditionsPath(locale)} className="px-5 py-2 rounded-lg border font-semibold text-[var(--red)] hover:underline">{seo.condLink}</Link>
          </div>
        </section>
      </main>

 <Footer locale={locale} />
 </>
 );
}
