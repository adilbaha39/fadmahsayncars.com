import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumb from "@/components/Breadcrumb";
import { pageMetadata } from "@/lib/seo";
import Icon from "@/components/Icon";

const PAGE_URL = "https://www.fadmahsayncars.com/ar/dalil-kiraa-sayyarat-marrakech";
const TITLE = "كراء السيارات في مراكش: الأثمنة والوثائق ونصائح";
const DESCRIPTION =
  "أثمنة كراء السيارات في مراكش ابتداء من 300 درهم لليوم، الوثائق المطلوبة، الوديعة 20.000 درهم، التأمين والإلغاء مع Fadma Hsayn Cars.";

export const metadata: Metadata = pageMetadata({
  locale: "ar",
  path: "/dalil-kiraa-sayyarat-marrakech",
  title: TITLE,
  description: DESCRIPTION,
  image: "/images/location-voiture-aeroport-maroc.webp",
});

const priceRows = [
  { cat: "اقتصادية", price: "300 درهم/يوم", models: "Dacia Sandero، Dacia Logan، Dacia Sandero Stepway، Renault Clio 5 (يدوي وأوتوماتيك)" },
  { cat: "متوسطة", price: "350 درهم/يوم", models: "Hyundai Accent، Hyundai Grand i10" },
  { cat: "عائلية ومتعددة الاستعمال", price: "400 درهم/يوم", models: "Dacia Duster، Hyundai Accent أوتوماتيك، Dacia Jogger (7 مقاعد)" },
  { cat: "SUV وأوتوماتيك", price: "450 درهم/يوم", models: "Hyundai Creta، Haval، Dacia Duster أوتوماتيك" },
  { cat: "SUV متميزة", price: "600 درهم/يوم", models: "Hyundai Tucson" },
];

const faqItems = [
  { q: "شحال كيكلف كراء السيارة في مراكش؟", a: "أثمنة Fadma Hsayn Cars تبدأ من 300 درهم لليوم حسب الموديل. سيارات SUV والأوتوماتيك كيكون ثمنها أعلى." },
  { q: "شنو الوثائق اللي خاصني؟", a: "رخصة سياقة سارية بعمر سنتين على الأقل. الأجانب يقدرون يستعملو رخصتهم الوطنية، وخاصك حتى بطاقة تعريف أو جواز سفر." },
  { q: "شحال هي الوديعة؟", a: "الوديعة 20.000 درهم. كتخلص نقدا أو بشيك أو ببطاقة بنكية، وكترجع في نهاية الكراء إلا ما كاين حتى ضرر." },
  { q: "واش التأمين مشمول؟", a: "نعم، التأمين مشمول في الثمن، والكيلومترات غير محدودة حسب شروط العقد." },
  { q: "واش نقدر نلغي الحجز؟", a: "نعم. الإلغاء مجاني حتى 48 ساعة قبل الاستلام." },
  { q: "واش كتوصلو السيارة للمطار ديال مراكش؟", a: "نعم، كنوصلو السيارة لمطار مراكش منارة. ثمن التوصيل كيتأكد على واتساب حسب التاريخ والمكان." },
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
    inLanguage: "ar",
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <Navbar locale="ar" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="mt-[70px]">
        <section className="bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white py-16 px-4 md:px-10">
          <div className="max-w-4xl mx-auto">
            <Breadcrumb items={[
              { name: "الرئيسية", url: "https://www.fadmahsayncars.com/ar" },
              { name: "دليل الكراء في مراكش", url: PAGE_URL },
            ]} />
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">{TITLE}</h1>
            <p className="text-lg text-white/90 max-w-2xl">كل ما تحتاج تعرفه قبل كراء سيارة في مراكش: الأثمنة، الوثائق، الوديعة، التأمين وطريقة الحجز.</p>
          </div>
        </section>

        <article className="py-16 px-4 md:px-10 max-w-3xl mx-auto text-gray-700 space-y-5 leading-relaxed">
          <div className="mb-8">
            <img src="/images/location-voiture-aeroport-maroc.webp" alt="كراء السيارات في مراكش" className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg" />
          </div>

          <p>
            كراء سيارة في مراكش كيعطيك حرية التنقل وزيارة المدينة، والخروج نحو الأطلس وورزازات والصحراء بدون ما تتقيد بمواعيد النقل العمومي. ولكن قبل ما تحجز، خاصك تعرف الأثمنة، والوثائق اللي كتطلبها الشركة، وشروط الوديعة والتأمين. هادا الدليل كيجمع ليك كلشي فمكان واحد.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">شحال كيكلف كراء السيارة في مراكش</h2>
          <p>
            مع Fadma Hsayn Cars، الثمن كيتحدد حسب الموديل وكيتحسب باليوم. الأثمنة تبدأ من 300 درهم لليوم وتوصل لـ 600 درهم لليوم للموديلات الكبيرة. هادي هي الأثمنة المرجعية حسب الفئة:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border rounded-xl overflow-hidden">
              <thead className="bg-gray-50 text-[var(--blue)]">
                <tr>
                  <th className="text-right p-3">الفئة</th>
                  <th className="text-right p-3">الثمن</th>
                  <th className="text-right p-3">الموديلات</th>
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
            إلا كنتي مسافر فالموسم أو بغيتي السيارة لمدة طويلة، صيفط طلب الثمن على واتساب، وغادي نعطيوك الثمن الدقيق لتواريخك.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">شنو كيدخل فالثمن</h2>
          <p>
            التأمين مشمول فالكراء، والكيلومترات غير محدودة حسب شروط العقد، باش تقدر تزور المغرب بلا ما تحسب المسافة. كما أن الإلغاء مجاني حتى 48 ساعة قبل الاستلام. الشي اللي كيتغير هو ثمن التوصيل لمكان معين، وهادا كيتأكد فطلب الثمن.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">الوديعة وطريقة الأداء</h2>
          <p>
            الوديعة 20.000 درهم، وكتخلص نقدا أو بشيك أو ببطاقة بنكية. كتترجع في نهاية الكراء إلا ما كاين حتى ضرر فالسيارة. ونصيحة: راجع السيارة مع الموظف قبل ما تخرج، وتأكد أن أي خدش أو علامة كتسجل فالوثيقة.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">الوثائق المطلوبة</h2>
          <p>
            خاصك رخصة سياقة سارية بعمر سنتين على الأقل. الأجانب يقدرون يستعملو رخصتهم الوطنية، وخاصك حتى بطاقة تعريف أو جواز سفر. إلا عندك شي حالة خاصة، صيفط لينا على واتساب قبل الحجز.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">شنو السيارة اللي تختار فمراكش</h2>
          <h3 className="text-lg font-semibold text-[var(--blue)]">التنقل فالمدينة والطرق المعبدة</h3>
          <p>
            إلا كنتي كتتنقل فالمدينة وكتدير رحلات قصيرة فالطرق المعبدة، سيارة اقتصادية بحال Dacia Sandero أو Renault Clio 5 أو Hyundai Accent مريحة وسهلة للركن، وهي الخيار الأعملي إلا كنتي وحدك أو فزوج بأمتعة قليلة.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">العائلات والأمتعة</h3>
          <p>
            لأربعة أشخاص مع حقائب، Dacia Duster أو Dacia Jogger ذي 7 مقاعد كيعطيوك مساحة أكبر. وإلا كان المسار كيدخل فالأطلس أو كيتجه للجنوب، SUV بحال Hyundai Creta أو Hyundai Tucson كيعطيك ارتياح أكثر.
          </p>
          <h3 className="text-lg font-semibold text-[var(--blue)]">أوتوماتيك ولا يدوي</h3>
          <p>
            إلا ما كنتيش معتاد على تبديل السرعة فالزحمة، اختار الأوتوماتيك. عندنا Clio 5 أوتوماتيك وAccent أوتوماتيك وDuster أوتوماتيك. ثمنهم كيكون أعلى من اليدوي، ولكن كيقللو التعب فالمدينة.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">التوصيل للمطار وللمدينة</h2>
          <p>
            كنقدرو نوصلو السيارة لمطار مراكش منارة أو لمركز المدينة، باش ما تضطرش تبحث على مكان الكراء ملي توصل. إلا تأخرت الرحلة أو تبدلات الساعة، صيفط لينا رقم الرحلة على واتساب. ثمن التوصيل كيتأكد فطلب الثمن.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">نصائح للسياقة فمراكش</h2>
          <p>
            الزحمة فوسط المدينة كتكون كبيرة، خصوصا فساعات الذروة وقرب المدينة القديمة. قبل ما تخرج، خطط للطريق بخريطة فالهاتف. ركن السيارة فالأزقة الضيقة ديال المدينة القديمة صعيب، فالأحسن تخليها فباركينغ وتمشي بالرجل. فالرحلات الطويلة، دير استراحات، وعمر السيارة بالوقود فالمدن الكبيرة، وتجنب السياقة الليلية فالطرق الجبلية.
          </p>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">كيفاش تحجز مع Fadma Hsayn Cars</h2>
          <p>
            الحجز بسيط. صيفط لينا رسالة على واتساب، متاحين 24 ساعة على 24 وطوال أيام الأسبوع، وقول لينا:
          </p>
          <ul className="list-disc ps-6 space-y-1">
            <li>تواريخ الكراء ووقت الاستلام</li>
            <li>مكان الاستلام ومكان الإرجاع</li>
            <li>عدد المسافرين والأمتعة</li>
            <li>الموديل اللي بغيتي أو الميزانية</li>
          </ul>

          <h2 className="text-xl font-bold text-[var(--blue)] pt-4">أسئلة شائعة</h2>
          <div className="space-y-4">
            {faqItems.map((item) => (
              <div key={item.q} className="border border-gray-100 rounded-xl p-5 shadow-sm bg-white">
                <h3 className="text-lg font-semibold text-[var(--blue)]">{item.q}</h3>
                <p className="mt-2">{item.a}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 p-8 bg-gradient-to-r from-[var(--blue)] to-[#0d1a3a] text-white rounded-2xl text-center">
            <h2 className="text-2xl font-extrabold mb-3">واش مستعد تكري سيارة فمراكش؟</h2>
            <p className="text-white/90 mb-6 max-w-xl mx-auto">صيفط طلب الثمن على واتساب، أو شوف الصفحات التالية للتفاصيل.</p>
            <a href="https://wa.me/212768254033" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-[var(--red)] text-white font-bold px-8 py-3 rounded-lg">
              طلب الثمن على واتساب <Icon name="whatsapp" className="text-xl" />
            </a>
            <div className="flex flex-wrap justify-center gap-4 mt-6 text-sm">
              <Link href="/ar/kiraa-sayyarat-marrakech" className="underline">كراء السيارات في مراكش</Link>
              <Link href="/ar/shurut-kiraa" className="underline">شروط الكراء</Link>
              <Link href="/ar/asila-kiraa" className="underline">الأسئلة الشائعة</Link>
            </div>
          </div>
        </article>
      </main>
      <Footer locale="ar" />
    </>
  );
}
