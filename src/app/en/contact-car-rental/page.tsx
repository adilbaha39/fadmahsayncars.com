import type { Metadata } from "next";
import ContactPage from "@/components/ContactPage";
import { pageMetadata } from "@/lib/seo";
import { getDict } from "@/data/i18n-dict";

const locale = "en" as const;

export const metadata: Metadata = pageMetadata({
 locale,
 path: "/contact-car-rental",
 title: getDict(locale).contact.title,
 description: getDict(locale).contact.description,
});

export default function Page() {
 return <ContactPage locale={locale} />;
}
