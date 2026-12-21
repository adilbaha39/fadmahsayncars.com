import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getDict } from "@/data/i18n-dict";
import { localizedPath, type Locale, marrakechPath, merzougaPath, oneWayPath, faqPath, conditionsPath, contactPath } from "@/lib/i18n";

export type CityKey = "marrakech" | "merzouga" | "errachidia" | "oneWay";

const cityConfig: Record<
 CityKey,
 {
 path: string;
 titleKey: "marrakechTitle" | "merzougaTitle" | "errachidiaTitle" | "oneWayTitle";
 descKey: "marrakechDesc" | "merzougaDesc" | "errachidiaDesc" | "oneWayDesc";
 img: string;
 }
> = {
 marrakech: {
 path: "/location-voiture-marrakech",
 titleKey: "marrakechTitle",
 descKey: "marrakechDesc",
 img: "location-voiture-marrakech-jamaa-elfna.webp",
 },
 merzouga: {
 path: "/location-voiture-merzouga",
 titleKey: "merzougaTitle",
 descKey: "merzougaDesc",
 img: "location-voiture-merzouga-desert.webp",
 },
 errachidia: {
 path: "/location-voiture-errachidia",
 titleKey: "errachidiaTitle",
 descKey: "errachidiaDesc",
 img: "location-voiture-errachidia.webp",
 },
 oneWay: {
 path: "/location-voiture-aller-simple",
 titleKey: "oneWayTitle",
 descKey: "oneWayDesc",
 img: "location-voiture-marrakech-jamaa-elfna.webp",
 },
};

/** Rich content — French first, then full EN / AR / ES */
const body: Record<CityKey, Record<Locale, { h2: string; p: string }[]>> = {
 marrakech: {
 fr: [
 {
 h2: "Location voiture aéroport Marrakech Menara",
 p: "La location de voiture à Marrakech commence souvent dès la sortie de l'aéroport Menara. Fadma Hsayn Cars organise la prise en charge sur place pour que vous récupériez votre véhicule rapidement après l'atterrissage, sans perdre de temps en navette ou en files d'attente inutiles. Que vous veniez pour un court séjour en médina ou pour un grand trajet vers le Sud, nous préparons une citadine, une berline ou un SUV selon vos besoins. Indiquez-nous votre numéro de vol et votre heure d'arrivée : nous coordonnons la remise du véhicule et vous expliquons le contrat, l'assurance et l'état des lieux avant le départ. Le tarif de prise en charge à l'aéroport se confirme sur WhatsApp selon la période et le modèle choisi.",
 },
 {
 h2: "Location voiture centre-ville et médina de Marrakech",
 p: "Besoin d'une location voiture Marrakech en centre-ville, près de Gueliz, de l'Hivernage ou à proximité de la médina ? Nous pouvons convenir d'un point de remise pratique pour éviter de circuler inutilement dans les rues étroites. Une petite voiture manuelle ou automatique convient très bien aux déplacements urbains, aux restaurants, aux riads et aux excursions d'une journée (Ourika, Essaouira, Ouarzazate). Pour les familles ou les bagages volumineux, un Jogger 7 places ou un SUV offre plus d'espace tout en restant simple à conduire sur les grands axes de la ville.",
 },
 {
 h2: "Quelle voiture choisir à Marrakech ?",
 p: "Notre flotte pour Marrakech mélange économie et polyvalence : Dacia Sandero, Logan et Clio pour la ville et le budget maîtrisé ; Dacia Duster, Hyundai Creta ou Tucson pour les routes de montagne et le confort sur longue distance ; Jogger pour les groupes. La location voiture Marrakech avec kilométrage illimité vous laisse libre d'enchaîner médina, Atlas et routes du Sud sans surveiller le compteur. Tous les véhicules sont assurés dans le cadre du contrat ; nous vous indiquons clairement ce qui est inclus et ce qui reste à votre charge (franchise, options éventuelles) avant la signature.",
 },
 {
 h2: "Aller simple Marrakech → Merzouga et road trips",
 p: "Beaucoup de voyageurs cherchent une location voiture Marrakech pour rejoindre Merzouga et les dunes d'Erg Chebbi sans revenir au point de départ. L'aller simple est possible selon les dates et le véhicule : vous prenez la voiture à Marrakech (aéroport ou point convenu) et vous la restituez à notre agence principale à Merzouga. C'est la formule idéale pour un road trip Marrakech–Ouarzazate–Merzouga ou pour enchaîner désert et nuits en campement. Un supplément peut s'appliquer ; nous le calculons à l'avance et vous l'envoyons par écrit sur WhatsApp avant toute réservation.",
 },
 {
 h2: "Documents, caution et conditions",
 p: "Pour une location voiture à Marrakech, prévoyez un permis de conduire valide avec au moins deux ans d'ancienneté (permis national étranger accepté pour les visiteurs). Une pièce d'identité ou un passeport est demandé. La caution s'élève à 20 000 MAD (espèces, chèque ou carte) et vous est rendue si aucun dommage n'est constaté à la restitution. L'assurance est incluse dans le tarif journalier affiché ; le kilométrage est illimité. L'annulation est gratuite jusqu'à 48 heures avant la prise en charge. Les conditions détaillées restent celles du contrat remis le jour J — posez toutes vos questions avant de confirmer.",
 },
 {
 h2: "Pourquoi louer avec Fadma Hsayn Cars à Marrakech ?",
 p: "Nous ne sommes pas une grande plateforme anonyme : Fadma Hsayn Cars est une agence marocaine basée à Merzouga, avec un service organisé à Marrakech et à Errachidia pour les voyageurs qui atterrissent au Nord ou au Sud-Est. Vous parlez à une équipe réelle, vous recevez une confirmation claire, et vous savez où rendre le véhicule. Les tarifs démarrent dès 300 MAD/jour selon le modèle et la saison. L'objectif est simple : une location voiture Marrakech fiable, transparente, adaptée à la médina comme au désert, avec un contact direct sur WhatsApp du premier message jusqu'à la restitution.",
 },
 {
 h2: "FAQ — location voiture Marrakech",
 p: "Peut-on récupérer la voiture à l'aéroport Menara ? Oui, la prise en charge aéroport est organisée sur réservation. Peut-on restituer à Merzouga ? Oui, en aller simple selon disponibilité. Quels documents ? Permis (2 ans min.) et pièce d'identité. L'assurance et le kilométrage sont-ils inclus ? Oui, dans le tarif de base indiqué. Comment réserver ? Envoyez dates, lieu de prise en charge, lieu de restitution, type de véhicule et heure de vol éventuelle au +212 7 68 25 40 33 : nous confirmons disponibilité et prix par écrit avant votre arrivée.",
 },
 {
 h2: "Réserver votre location voiture à Marrakech",
 p: "Le moyen le plus rapide est WhatsApp (+212 7 68 25 40 33). Indiquez la date et l'heure de prise en charge (vol Menara ou centre-ville), la date de restitution, le lieu de retour (Marrakech ou Merzouga), le nombre de passagers et le type de voiture souhaité. Nous vérifions le planning, nous vous proposons un véhicule disponible et nous vous renvoyons un récapitulatif clair. Une fois d'accord, votre location voiture Marrakech est réservée — vous n'avez plus qu'à arriver et prendre la route.",
 },
 ],
 en: [
 {
 h2: "Car rental at Marrakech Menara Airport",
 p: "Car rental in Marrakech often starts right after you land at Menara Airport. Fadma Hsayn Cars arranges airport pickup so you can collect your vehicle quickly after arrival, without long shuttle waits. Whether you are staying a few days in the medina or driving south, we prepare a city car, sedan or SUV to match your trip. Share your flight number and arrival time: we coordinate handover and explain the contract, insurance and vehicle condition before you leave. Airport pickup pricing is confirmed on WhatsApp according to season and model.",
 },
 {
 h2: "Car rental in Marrakech city centre and medina area",
 p: "Need car rental Marrakech near Gueliz, Hivernage or close to the medina? We can agree a convenient handover point so you avoid unnecessary driving in narrow streets. A compact manual or automatic car works well for city trips, riads, restaurants and day excursions (Ourika, Essaouira, Ouarzazate). For families or larger luggage, a 7-seat Jogger or an SUV gives more space while remaining easy to drive on the main roads of Marrakech.",
 },
 {
 h2: "Which car should you choose in Marrakech?",
 p: "Our Marrakech fleet mixes economy and flexibility: Dacia Sandero, Logan and Renault Clio for the city and a controlled budget; Dacia Duster, Hyundai Creta or Tucson for mountain roads and long-distance comfort; Jogger for groups. Car rental Marrakech with unlimited mileage lets you combine medina, Atlas and southern routes without watching the odometer. Vehicles are covered under the rental contract; we clearly state what is included and what remains your responsibility (excess, optional extras) before you sign.",
 },
 {
 h2: "One-way Marrakech → Merzouga and road trips",
 p: "Many travellers want car rental Marrakech to reach Merzouga and the Erg Chebbi dunes without returning to the start point. One-way rental is available depending on dates and vehicle: pick up in Marrakech (airport or agreed point) and drop off at our main agency in Merzouga. Ideal for a Marrakech–Ouarzazate–Merzouga road trip or desert camps. A supplement may apply; we calculate it in advance and send it in writing on WhatsApp before any booking.",
 },
 {
 h2: "Documents, deposit and rental conditions",
 p: "For car rental in Marrakech, bring a valid driving licence held for at least two years (foreign national licences accepted for visitors) and an ID or passport. The deposit is 20,000 MAD (cash, cheque or card) and is returned if no damage is found at drop-off. Insurance is included in the daily rate shown; mileage is unlimited. Free cancellation up to 48 hours before pickup. Full terms are those of the contract handed over on the day — ask every question before you confirm.",
 },
 {
 h2: "Why rent with Fadma Hsayn Cars in Marrakech?",
 p: "We are not an anonymous booking platform: Fadma Hsayn Cars is a Moroccan agency based in Merzouga, with organised service in Marrakech and Errachidia for travellers landing in the north or south-east. You speak to a real team, you get a clear confirmation, and you know where to return the car. Rates start from 300 MAD/day depending on model and season. The goal is simple: reliable car rental Marrakech, transparent conditions, suited to the medina and the desert, with direct WhatsApp contact from the first message to drop-off.",
 },
 {
 h2: "FAQ — car rental Marrakech",
 p: "Can I pick up at Menara Airport? Yes, airport handover is arranged on booking. Can I return in Merzouga? Yes, as a one-way rental subject to availability. Which documents? Licence (min. 2 years) and ID. Are insurance and mileage included? Yes, in the base rate quoted. How to book? Send dates, pickup place, return place, vehicle type and flight time if any to +212 7 68 25 40 33 — we confirm availability and price in writing before you arrive.",
 },
 {
 h2: "Book your car rental in Marrakech",
 p: "The fastest way is WhatsApp (+212 7 68 25 40 33). Share pickup date and time (Menara flight or city centre), return date, return location (Marrakech or Merzouga), number of passengers and preferred car type. We check the schedule, propose an available vehicle and send a clear summary. Once you agree, your car rental Marrakech is reserved — you only need to arrive and hit the road.",
 },
 ],
 ar: [
 {
 h2: "كراء السيارات في مطار مراكش المنارة",
 p: "غالباً ما يبدأ كراء السيارات في مراكش مباشرة بعد الهبوط في مطار المنارة. تنظّم Fadma Hsayn Cars الاستلام في المطار لتستلم سيارتك بسرعة بعد الوصول دون انتظار طويل. سواء كنت ستقيم أياماً في المدينة القديمة أو ستتوجه جنوباً، نجهّز سيارة حضرية أو سيدان أو SUV حسب رحلتك. أرسل رقم الرحلة ووقت الوصول: ننسّق التسليم ونشرح العقد والتأمين وحالة السيارة قبل الانطلاق. سعر الاستلام في المطار يُؤكَّد عبر واتساب حسب الموسم والموديل.",
 },
 {
 h2: "كراء السيارات في وسط مراكش وقرب المدينة القديمة",
 p: "تحتاج كراء السيارات مراكش قرب كيلز أو الإقامة أو قرب المدينة القديمة؟ يمكننا الاتفاق على نقطة تسليم مريحة لتجنّب القيادة في الأزقة الضيقة. سيارة صغيرة يدوية أو أوتوماتيك مناسبة للتنقل في المدينة والرياض والمطاعم ورحلات اليوم الواحد (أوريكا، الصويرة، ورزازات). للعائلات أو الأمتعة الكثيرة، Jogger بـ 7 مقاعد أو SUV تعطي مساحة أكبر مع سهولة القيادة على المحاور الرئيسية لمراكش.",
 },
 {
 h2: "أي سيارة تختار في مراكش؟",
 p: "يجمع أسطولنا في مراكش بين الاقتصاد والمرونة: داسيا سانديرو ولوغان ورينو كليو للمدينة والميزانية المضبوطة؛ داسيا داستر وهيونداي كريتا أو توسان لطرق الجبل والراحة في المسافات الطويلة؛ Jogger للمجموعات. كراء السيارات مراكش مع كيلومترات غير محدودة يتيح لك الجمع بين المدينة والأطلس والطرق الجنوبية دون مراقبة العداد. السيارات مشمولة بعقد الكراء؛ نوضح ما هو مشمول وما يبقى على عاتقك (التحمل، الإضافات) قبل التوقيع.",
 },
 {
 h2: "اتجاه واحد مراكش ← مرزوكة والرحلات البرية",
 p: "كثير من المسافرين يريدون كراء السيارات مراكش للوصول إلى مرزوكة وكثبان إرغ شبي دون العودة لنقطة الانطلاق. الاتجاه الواحد متاح حسب التواريخ والسيارة: تستلم في مراكش (المطار أو نقطة متفق عليها) وترجع في وكالتنا الرئيسية بمرزوكة. مثالي لرحلة مراكش–ورزازات–مرزوكة أو مخيمات الصحراء. قد يُطبَّق مكمل؛ نحسبه مسبقاً ونرسله كتابياً عبر واتساب قبل أي حجز.",
 },
 {
 h2: "الوثائق والوديعة وشروط الكراء",
 p: "لكراء سيارة في مراكش، أحضر رخصة سياقة سارية منذ سنتين على الأقل (تُقبل رخصة الزوار الأجانب الوطنية) وبطاقة هوية أو جواز سفر. الوديعة 20 000 درهم (نقد أو شيك أو بطاقة) وتُسترجع إن لم يُلاحظ ضرر عند الإرجاع. التأمين مشمول في السعر اليومي المعروض؛ الكيلومترات غير محدودة. إلغاء مجاني حتى 48 ساعة قبل الاستلام. الشروط الكاملة هي شروط العقد المسلَّم يوم الاستلام — اسأل عن كل شيء قبل التأكيد.",
 },
 {
 h2: "لماذا Fadma Hsayn Cars في مراكش؟",
 p: "لسنا منصة حجز مجهولة: Fadma Hsayn Cars وكالة مغربية مقرها مرزوكة، مع خدمة منظمة في مراكش والرشيدية للمسافرين الذين يصلون شمالاً أو جنوباً شرقياً. تتحدث مع فريق حقيقي، تتلقى تأكيداً واضحاً، وتعرف أين تُرجع السيارة. الأسعار تبدأ من 300 درهم/يوم حسب الموديل والموسم. الهدف بسيط: كراء سيارات مراكش موثوق وشفاف، يناسب المدينة والصحراء، مع تواصل مباشر عبر واتساب من أول رسالة حتى الإرجاع.",
 },
 {
 h2: "أسئلة شائعة — كراء السيارات مراكش",
 p: "هل يمكن الاستلام في مطار المنارة؟ نعم، يُنظَّم تسليم المطار عند الحجز. هل يمكن الإرجاع في مرزوكة؟ نعم، باتجاه واحد حسب التوفر. ما الوثائق؟ رخصة (سنتان على الأقل) وهوية. هل التأمين والكيلومترات مشمولان؟ نعم، في السعر الأساسي المعروض. كيف أحجز؟ أرسل التواريخ ومكان الاستلام ومكان الإرجاع ونوع السيارة ووقت الرحلة إن وُجد إلى +212 7 68 25 40 33 — نؤكد التوفر والسعر كتابياً قبل وصولك.",
 },
 {
 h2: "احجز كراء سيارتك في مراكش",
 p: "أسرع طريقة هي واتساب (+212 7 68 25 40 33). أرسل تاريخ ووقت الاستلام (رحلة المنارة أو وسط المدينة)، تاريخ الإرجاع، مكان الرجوع (مراكش أو مرزوكة)، عدد المسافرين ونوع السيارة المرغوب. نتحقق من الجدول، نقترح سيارة متاحة، ونرسل ملخصاً واضحاً. بعد موافقتك يُحجز كراء السيارات مراكش — لم يبقَ إلا الوصول والانطلاق.",
 },
 ],
 es: [
 {
 h2: "Alquiler de coche en el aeropuerto Marrakech Menara",
 p: "El alquiler de coche en Marrakech suele empezar nada más aterrizar en el aeropuerto Menara. Fadma Hsayn Cars organiza la recogida en el aeropuerto para que recoja su vehículo con rapidez, sin largas esperas de lanzadera. Tanto si se queda unos días en la medina como si conduce hacia el sur, preparamos un utilitario, un sedán o un SUV según su viaje. Indique número de vuelo y hora de llegada: coordinamos la entrega y le explicamos el contrato, el seguro y el estado del vehículo antes de salir. El precio de la recogida en aeropuerto se confirma por WhatsApp según temporada y modelo.",
 },
 {
 h2: "Alquiler de coche en el centro y cerca de la medina de Marrakech",
 p: "¿Necesita alquiler coche Marrakech cerca de Gueliz, Hivernage o de la medina? Podemos acordar un punto de entrega cómodo para evitar circular por calles estrechas. Un coche compacto manual o automático sirve bien para la ciudad, riads, restaurantes y excursiones de un día (Ourika, Essaouira, Ouarzazate). Para familias o mucho equipaje, un Jogger de 7 plazas o un SUV ofrece más espacio y sigue siendo fácil de conducir en las vías principales de Marrakech.",
 },
 {
 h2: "¿Qué coche elegir en Marrakech?",
 p: "Nuestra flota en Marrakech combina economía y versatilidad: Dacia Sandero, Logan y Renault Clio para la ciudad y un presupuesto controlado; Dacia Duster, Hyundai Creta o Tucson para carreteras de montaña y confort en larga distancia; Jogger para grupos. El alquiler coche Marrakech con kilometraje ilimitado le permite unir medina, Atlas y rutas del sur sin mirar el contador. Los vehículos están cubiertos por el contrato; indicamos con claridad qué está incluido y qué queda a su cargo (franquicia, extras) antes de firmar.",
 },
 {
 h2: "Solo ida Marrakech → Merzouga y road trips",
 p: "Muchos viajeros buscan alquiler coche Marrakech para llegar a Merzouga y las dunas de Erg Chebbi sin volver al punto de partida. El solo ida es posible según fechas y vehículo: recoge en Marrakech (aeropuerto o punto acordado) y devuelve en nuestra agencia principal en Merzouga. Ideal para un road trip Marrakech–Ouarzazate–Merzouga o campamentos en el desierto. Puede aplicarse un suplemento; lo calculamos de antemano y se lo enviamos por escrito en WhatsApp antes de reservar.",
 },
 {
 h2: "Documentos, fianza y condiciones",
 p: "Para alquilar un coche en Marrakech, aporte un permiso de conducir válido con al menos dos años de antigüedad (se acepta el permiso nacional de visitantes extranjeros) y un documento de identidad o pasaporte. La fianza es de 20.000 MAD (efectivo, cheque o tarjeta) y se devuelve si no hay daños en la devolución. El seguro está incluido en la tarifa diaria indicada; el kilometraje es ilimitado. Cancelación gratuita hasta 48 horas antes de la recogida. Las condiciones completas son las del contrato entregado el día de la recogida — pregunte todo antes de confirmar.",
 },
 {
 h2: "¿Por qué alquilar con Fadma Hsayn Cars en Marrakech?",
 p: "No somos una gran plataforma anónima: Fadma Hsayn Cars es una agencia marroquí con base en Merzouga y servicio organizado en Marrakech y Errachidia para viajeros que aterrizan en el norte o el sureste. Habla con un equipo real, recibe una confirmación clara y sabe dónde devolver el coche. Las tarifas empiezan desde 300 MAD/día según modelo y temporada. El objetivo es simple: un alquiler coche Marrakech fiable y transparente, apto para la medina y el desierto, con contacto directo por WhatsApp desde el primer mensaje hasta la devolución.",
 },
 {
 h2: "FAQ — alquiler coche Marrakech",
 p: "¿Puedo recoger en el aeropuerto Menara? Sí, la entrega en aeropuerto se organiza con la reserva. ¿Puedo devolver en Merzouga? Sí, en solo ida según disponibilidad. ¿Qué documentos? Permiso (mín. 2 años) e identidad. ¿Seguro y kilometraje incluidos? Sí, en la tarifa base indicada. ¿Cómo reservar? Envíe fechas, lugar de recogida, lugar de devolución, tipo de vehículo y hora de vuelo si aplica al +212 7 68 25 40 33: confirmamos disponibilidad y precio por escrito antes de su llegada.",
 },
 {
 h2: "Reserve su alquiler de coche en Marrakech",
 p: "La forma más rápida es WhatsApp (+212 7 68 25 40 33). Indique fecha y hora de recogida (vuelo Menara o centro), fecha de devolución, lugar de retorno (Marrakech o Merzouga), número de pasajeros y tipo de coche deseado. Comprobamos la agenda, proponemos un vehículo disponible y enviamos un resumen claro. Cuando esté de acuerdo, su alquiler coche Marrakech queda reservado: solo tiene que llegar y ponerse en ruta.",
 },
 ],
 },
 merzouga: {
 fr: [
 {
 h2: "Agence principale à Merzouga",
 p: "Fadma Hsayn Cars a son agence principale à Merzouga, au cœur du désert et à proximité d'Erg Chebbi. La prise en charge et la restitution se font sur place. C'est le point de départ idéal pour explorer les dunes, les villages environnants et les routes du Sud marocain en toute liberté.",
 },
 {
 h2: "Véhicules adaptés au désert et aux routes du Sud",
 p: "Nous recommandons souvent un SUV (Dacia Duster, Hyundai Creta, Tucson…) pour les trajets vers et autour de Merzouga. Les conditions concernant les pistes et les dunes doivent être clarifiées avant le départ: certaines zones ne sont pas adaptées à tous les véhicules. Notre équipe vous conseille selon votre itinéraire.",
 },
 {
 h2: "Arrivée via Errachidia ou depuis Marrakech",
 p: "Si vous atterrissez à l'aéroport d'Errachidia, la livraison est possible (). Depuis Marrakech, une location aller simple jusqu'à Merzouga peut être organisée. Dans les deux cas, indiquez vos horaires pour que la remise du véhicule se fasse dans les meilleures conditions.",
 },
 {
 h2: "Tarifs et conditions",
 p: "Assurance incluse, kilométrage illimité, caution 20 000 MAD. Annulation gratuite jusqu'à 48 h avant la prise en charge. Permis valide (2 ans minimum); permis national accepté pour les étrangers. Paiement en espèces ou par carte.",
 },
 {
 h2: "Réserver à Merzouga",
 p: "Envoyez un message WhatsApp avec vos dates, le nombre de voyageurs et le type de véhicule. Nous confirmons la disponibilité et les conditions avant votre arrivée dans le désert.",
 },
 ],
 en: [
 {
 h2: "Main agency in Merzouga",
 p: "Fadma Hsayn Cars has its main agency in Merzouga, in the heart of the desert near Erg Chebbi. Pickup and return are on site. It is the ideal base to explore the dunes, nearby villages and southern Moroccan roads freely.",
 },
 {
 h2: "Vehicles suited to the desert and southern roads",
 p: "We often recommend an SUV (Dacia Duster, Hyundai Creta, Tucson…) for trips to and around Merzouga. Terms for tracks and dunes must be clarified before departure: some areas are not suitable for every vehicle. Our team advises you according to your itinerary.",
 },
 {
 h2: "Arrival via Errachidia or from Marrakech",
 p: "If you land at Errachidia airport, delivery is available (). From Marrakech, a one-way rental to Merzouga can be arranged. In both cases, share your schedule so vehicle handover goes smoothly.",
 },
 {
 h2: "Rates and conditions",
 p: "Insurance included, unlimited mileage, deposit 20,000 MAD. Free cancellation up to 48h before pickup. Valid licence (minimum 2 years); national licence accepted for foreign visitors. Cash or card payment.",
 },
 {
 h2: "Book in Merzouga",
 p: "Send a WhatsApp message with your dates, number of travellers and vehicle type. We confirm availability and terms before you arrive in the desert.",
 },
 ],
 ar: [
 {
 h2: "الوكالة الرئيسية في مرزوكة",
 p: "لدى Fadma Hsayn Cars وكالتها الرئيسية في مرزوكة، في قلب الصحراء قرب إرغ شبي. الاستلام والإرجاع في المكان. قاعدة مثالية لاستكشاف الكثبان والقرى المجاورة وطرق جنوب المغرب بحرية.",
 },
 {
 h2: "سيارات مناسبة للصحراء وطرق الجنوب",
 p: "غالباً نوصي بـ SUV (داسيا داستر، هيونداي كريتا، توسان…) للرحلات نحو مرزوكة وحولها. يجب توضيح شروط المسارات والكثبان قبل الانطلاق: بعض المناطق غير مناسبة لكل السيارات. فريقنا ينصحك حسب مسارك.",
 },
 {
 h2: "الوصول عبر الرشيدية أو من مراكش",
 p: "إن هبطت في مطار الرشيدية، التوصيل متاح (). من مراكش يمكن تنظيم كراء باتجاه واحد إلى مرزوكة. في الحالتين أرسل مواعيدك ليسير تسليم السيارة بسلاسة.",
 },
 {
 h2: "الأسعار والشروط",
 p: "تأمين مشمول، كيلومترات غير محدودة، وديعة 20 000 درهم. إلغاء مجاني حتى 48 ساعة قبل الاستلام. رخصة سارية (سنتان على الأقل)؛ تُقبل الرخصة الوطنية للأجانب. الدفع نقداً أو بالبطاقة.",
 },
 {
 h2: "الحجز في مرزوكة",
 p: "أرسل رسالة واتساب مع التواريخ وعدد المسافرين ونوع السيارة. نؤكد التوفر والشروط قبل وصولك إلى الصحراء.",
 },
 ],
 es: [
 {
 h2: "Agencia principal en Merzouga",
 p: "Fadma Hsayn Cars tiene su agencia principal en Merzouga, en el corazón del desierto cerca de Erg Chebbi. Recogida y devolución in situ. Base ideal para explorar dunas, pueblos cercanos y carreteras del sur de Marruecos con libertad.",
 },
 {
 h2: "Vehículos adaptados al desierto y al sur",
 p: "A menudo recomendamos un SUV (Dacia Duster, Hyundai Creta, Tucson…) para viajes hacia y alrededor de Merzouga. Las condiciones sobre pistas y dunas deben aclararse antes de partir: algunas zonas no convienen a todos los vehículos. Nuestro equipo le asesora según su itinerario.",
 },
 {
 h2: "Llegada por Errachidia o desde Marrakech",
 p: "Si aterriza en el aeropuerto de Errachidia, la entrega está disponible (). Desde Marrakech se puede organizar un alquiler solo ida hasta Merzouga. En ambos casos indique horarios para una entrega fluida.",
 },
 {
 h2: "Tarifas y condiciones",
 p: "Seguro incluido, kilometraje ilimitado, fianza 20.000 MAD. Cancelación gratuita hasta 48h antes de la recogida. Permiso válido (mínimo 2 años); permiso nacional aceptado para extranjeros. Pago en efectivo o con tarjeta.",
 },
 {
 h2: "Reservar en Merzouga",
 p: "Envíe un mensaje de WhatsApp con fechas, número de viajeros y tipo de vehículo. Confirmamos disponibilidad y condiciones antes de su llegada al desierto.",
 },
 ],
 },
 errachidia: {
 fr: [
 {
 h2: "Location avec livraison à l'aéroport d'Errachidia",
 p: "L'aéroport d'Errachidia (Moulay Ali Cherif) est la porte d'entrée pratique vers Merzouga et le désert d'Erg Chebbi. Fadma Hsayn Cars propose la livraison sur place. Indiquez l'heure d'arrivée de votre vol afin d'organiser la prise en charge sans stress.",
 },
 {
 h2: "Vers Merzouga en toute liberté",
 p: "Depuis Errachidia, la route vers Merzouga est un classique du Sud. Un véhicule fiable vous permet d'arrêter-vous selon vos envies et de gérer votre rythme. Les SUV sont souvent appréciés pour ce trajet; nous disposons aussi de citadines et berlines selon disponibilité.",
 },
 {
 h2: "Aller simple Errachidia → Merzouga",
 p: "Vous pouvez récupérer la voiture à Errachidia et la rendre à Merzouga si les dates et le véhicule le permettent. Confirmez toujours les conditions et d'éventuels frais supplémentaires avant de valider la réservation.",
 },
 {
 h2: "Ce qui est inclus",
 p: "Assurance incluse, kilométrage illimité, caution 20 000 MAD. Annulation gratuite jusqu'à 48 h avant. Permis valide (2 ans min.). Paiement espèces ou carte. Agence principale à Merzouga pour la restitution et le suivi.",
 },
 {
 h2: "Réserver pour Errachidia",
 p: "Sur WhatsApp, précisez le numéro de vol, l'heure d'arrivée, la durée de location et le lieu de restitution souhaité. Nous vous répondons avec une confirmation claire.",
 },
 ],
 en: [
 {
 h2: "Rental with delivery at Errachidia Airport",
 p: "Errachidia Airport (Moulay Ali Cherif) is a practical gateway to Merzouga and the Erg Chebbi desert. Fadma Hsayn Cars offers on-site delivery. Share your flight arrival time so we can organise a smooth handover.",
 },
 {
 h2: "To Merzouga at your own pace",
 p: "From Errachidia, the road to Merzouga is a classic of the South. A reliable vehicle lets you stop when you want and set your own pace. SUVs are often preferred for this trip; we also have city cars and sedans subject to availability.",
 },
 {
 h2: "One-way Errachidia → Merzouga",
 p: "You can pick up the car in Errachidia and return it in Merzouga if dates and vehicle allow. Always confirm terms and any extra fees before confirming the booking.",
 },
 {
 h2: "What is included",
 p: "Insurance included, unlimited mileage, deposit 20,000 MAD. Free cancellation up to 48h before. Valid licence (min. 2 years). Cash or card. Main agency in Merzouga for return and follow-up.",
 },
 {
 h2: "Book for Errachidia",
 p: "On WhatsApp, specify flight number, arrival time, rental duration and preferred return location. We reply with a clear confirmation.",
 },
 ],
 ar: [
 {
 h2: "كراء مع توصيل في مطار الرشيدية",
 p: "مطار الرشيدية (مولاي علي الشريف) بوابة عملية نحو مرزوكة وصحراء إرغ شبي. تقدم Fadma Hsayn Cars التوصيل في المكان. أرسل وقت وصول رحلتك لتنظيم التسليم دون توتر.",
 },
 {
 h2: "نحو مرزوكة بإيقاعك",
 p: "من الرشيدية، الطريق إلى مرزوكة كلاسيكي في الجنوب. سيارة موثوقة تتيح لك التوقف كما تشاء. غالباً تُفضَّل سيارات SUV لهذه الرحلة؛ لدينا أيضاً حضريات وسيدان حسب التوفر.",
 },
 {
 h2: "اتجاه واحد الرشيدية ← مرزوكة",
 p: "يمكنك استلام السيارة في الرشيدية وإرجاعها في مرزوكة إن سمحت التواريخ والسيارة. أكّد دائماً الشروط وأي رسوم إضافية قبل تأكيد الحجز.",
 },
 {
 h2: "ما يشمله العرض",
 p: "تأمين مشمول، كيلومترات غير محدودة، وديعة 20 000 درهم. إلغاء مجاني حتى 48 ساعة قبل. رخصة سارية (سنتان على الأقل). نقد أو بطاقة. الوكالة الرئيسية في مرزوكة للإرجاع والمتابعة.",
 },
 {
 h2: "الحجز لمطار الرشيدية",
 p: "عبر واتساب حدّد رقم الرحلة ووقت الوصول ومدة الكراء ومكان الإرجاع المطلوب. نرد بتأكيد واضح.",
 },
 ],
 es: [
 {
 h2: "Alquiler con entrega en el aeropuerto de Errachidia",
 p: "El aeropuerto de Errachidia (Moulay Ali Cherif) es una puerta práctica hacia Merzouga y el desierto de Erg Chebbi. Fadma Hsayn Cars ofrece entrega in situ por. Indique la hora de llegada del vuelo para organizar la entrega sin estrés.",
 },
 {
 h2: "Hacia Merzouga a su ritmo",
 p: "Desde Errachidia, la carretera a Merzouga es un clásico del sur. Un vehículo fiable le permite parar a voluntad. Los SUV suelen preferirse para este trayecto; también disponemos de utilitarios y sedanes según disponibilidad.",
 },
 {
 h2: "Solo ida Errachidia → Merzouga",
 p: "Puede recoger el coche en Errachidia y devolverlo en Merzouga si las fechas y el vehículo lo permiten. Confirme siempre las condiciones y posibles suplementos antes de validar la reserva.",
 },
 {
 h2: "Qué está incluido",
 p: "Seguro incluido, kilometraje ilimitado, fianza 20.000 MAD. Cancelación gratuita hasta 48h antes. Permiso válido (mín. 2 años). Efectivo o tarjeta. Agencia principal en Merzouga para devolución y seguimiento.",
 },
 {
 h2: "Reservar para Errachidia",
 p: "Por WhatsApp indique número de vuelo, hora de llegada, duración del alquiler y lugar de devolución. Respondemos con una confirmación clara.",
 },
 ],
 },
 oneWay: {
 fr: [
 {
 h2: "Qu'est-ce que la location aller simple ?",
 p: "La location aller simple permet de récupérer le véhicule dans une ville et de le restituer dans une autre, sans revenir au point de départ. Chez Fadma Hsayn Cars, les trajets les plus demandés sont Marrakech → Merzouga et Errachidia → Merzouga.",
 },
 {
 h2: "Pour qui est-ce utile ?",
 p: "Idéal pour un road trip vers le désert, un circuit Sud, ou si votre vol arrive à Marrakech / Errachidia et que vous poursuivez vers Merzouga. Vous évitez les transferts multiples et gardez votre autonomie sur place.",
 },
 {
 h2: "Conditions et supplément",
 p: "La disponibilité dépend des dates et du véhicule. Un supplément peut s'appliquer pour l'aller simple. Caution, assurance, kilométrage et état des lieux restent soumis au contrat habituel. Tout doit être confirmé par écrit (WhatsApp) avant réservation.",
 },
 {
 h2: "Comment préparer votre demande",
 p: "Indiquez: date et lieu de prise en charge, date et lieu de restitution, nombre de passagers, type de véhicule souhaité, et si une livraison aéroport est nécessaire (Marrakech, Errachidia).",
 },
 {
 h2: "Réserver un aller simple",
 p: "Contactez Fadma Hsayn Cars sur WhatsApp avec ces informations. Nous vérifions la faisabilité et vous envoyons une proposition claire avant votre voyage.",
 },
 ],
 en: [
 {
 h2: "What is a one-way rental?",
 p: "One-way rental means picking up the vehicle in one city and returning it in another, without going back to the start. At Fadma Hsayn Cars, the most requested routes are Marrakech → Merzouga and Errachidia → Merzouga.",
 },
 {
 h2: "Who is it for?",
 p: "Ideal for a desert road trip, a southern circuit, or if your flight lands in Marrakech / Errachidia and you continue to Merzouga. You avoid multiple transfers and keep your independence on site.",
 },
 {
 h2: "Conditions and supplement",
 p: "Availability depends on dates and vehicle. A supplement may apply for one-way. Deposit, insurance, mileage and inspection remain under the usual contract. Everything must be confirmed in writing (WhatsApp) before booking.",
 },
 {
 h2: "How to prepare your request",
 p: "State: pickup date and place, return date and place, number of passengers, preferred vehicle type, and whether airport delivery is needed (Marrakech, Errachidia).",
 },
 {
 h2: "Book a one-way rental",
 p: "Contact Fadma Hsayn Cars on WhatsApp with this information. We check feasibility and send a clear offer before your trip.",
 },
 ],
 ar: [
 {
 h2: "ما هو الكراء باتجاه واحد؟",
 p: "الكراء باتجاه واحد يعني استلام السيارة في مدينة وإرجاعها في أخرى دون العودة لنقطة البداية. عند Fadma Hsayn Cars أكثر المسارات طلباً هي مراكش ← مرزوكة والرشيدية ← مرزوكة.",
 },
 {
 h2: "لمن يناسب؟",
 p: "مثالي لرحلة صحراوية أو مسار في الجنوب، أو إن هبطت طائرتك في مراكش/الرشيدية وتواصل نحو مرزوكة. تتجنب التنقلات المتعددة وتحافظ على استقلاليتك في المكان.",
 },
 {
 h2: "الشروط والمكمل",
 p: "التوفر حسب التواريخ والسيارة. قد يُطبق مكمل للاتجاه الواحد. الوديعة والتأمين والكيلومترات والفحص تبقى وفق العقد المعتاد. يجب تأكيد كل شيء كتابياً (واتساب) قبل الحجز.",
 },
 {
 h2: "كيف تجهّز طلبك",
 p: "حدّد: تاريخ ومكان الاستلام، تاريخ ومكان الإرجاع، عدد الركاب، نوع السيارة، وهل تحتاج توصيل المطار (مراكش، الرشيدية).",
 },
 {
 h2: "احجز كراء باتجاه واحد",
 p: "تواصل مع Fadma Hsayn Cars عبر واتساب بهذه المعلومات. نتحقق من الإمكانية ونرسل عرضاً واضحاً قبل سفرك.",
 },
 ],
 es: [
 {
 h2: "¿Qué es el alquiler solo ida?",
 p: "El alquiler solo ida permite recoger el vehículo en una ciudad y devolverlo en otra, sin volver al punto de partida. En Fadma Hsayn Cars, las rutas más solicitadas son Marrakech → Merzouga y Errachidia → Merzouga.",
 },
 {
 h2: "¿Para quién es útil?",
 p: "Ideal para un road trip al desierto, un circuito del sur, o si su vuelo llega a Marrakech / Errachidia y continúa hacia Merzouga. Evita traslados múltiples y mantiene su autonomía in situ.",
 },
 {
 h2: "Condiciones y suplemento",
 p: "La disponibilidad depende de fechas y vehículo. Puede aplicarse un suplemento por solo ida. Fianza, seguro, kilometraje e inventario siguen el contrato habitual. Todo debe confirmarse por escrito (WhatsApp) antes de reservar.",
 },
 {
 h2: "Cómo preparar su solicitud",
 p: "Indique: fecha y lugar de recogida, fecha y lugar de devolución, número de pasajeros, tipo de vehículo, y si necesita entrega en aeropuerto (Marrakech, Errachidia).",
 },
 {
 h2: "Reservar solo ida",
 p: "Contacte Fadma Hsayn Cars por WhatsApp con esta información. Comprobamos la viabilidad y enviamos una propuesta clara antes de su viaje.",
 },
 ],
 },
};

export default function CityPage({ locale, city }: { locale: Locale; city: CityKey }) {
 const cfg = cityConfig[city];
 const t = getDict(locale);
 const lp = (p: string) => localizedPath(p, locale);
 const sections = body[city][locale];
 const title = t.cities[cfg.titleKey];
 const desc = t.cities[cfg.descKey];

 return (
 <>
 <Navbar locale={locale} />
 <main className="mt-[70px]">
 <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4">
 <div className="max-w-3xl mx-auto">
 <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{title}</h1>
 <p className="text-lg text-white/90">{desc}</p>
 </div>
 </section>
 <section className="py-12 px-4 max-w-3xl mx-auto space-y-10 text-gray-700 leading-relaxed">
 <img src={`/images/${cfg.img}`} alt={title} className="w-full h-56 md:h-72 object-cover rounded-2xl" />
 {sections.map((s, i) => (
 <div key={i}>
 <h2 className="text-xl font-bold text-[var(--blue)] mb-3">{s.h2}</h2>
 <p>{s.p}</p>
 </div>
 ))}
 <p className="pt-2 border-t border-gray-100 pt-6">
 <Link href={faqPath(locale)} className="text-[var(--red)] font-semibold">
 {t.nav.faq}
 </Link>
 {" · "}
 <Link href={conditionsPath(locale)} className="text-[var(--red)] font-semibold">
 {t.nav.conditions}
 </Link>
 {" · "}
 <Link href={contactPath(locale)} className="text-[var(--red)] font-semibold">
 {t.nav.contact}
 </Link>
 {" · "}
 <Link href={oneWayPath(locale)} className="text-[var(--red)] font-semibold">
 {t.nav.oneWay}
 </Link>
 </p>
 <a
 href="https://wa.me/212768254033"
 className="inline-block mt-2 bg-[var(--red)] text-white font-bold px-6 py-3 rounded-lg"
 >
 {t.common.bookWhatsApp}
 </a>
 </section>
 </main>
 <Footer locale={locale} />
 </>
 );
}
