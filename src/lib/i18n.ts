export const locales = ["fr", "en", "ar", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "fr";

export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
  es: "Español",
};

export const localeDir: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  en: "ltr",
  ar: "rtl",
  es: "ltr",
};

export const localeOg: Record<Locale, string> = {
  fr: "fr_MA",
  en: "en_US",
  ar: "ar_MA",
  es: "es_ES",
};

/** Keyword-based path per locale (no locale prefix) */
export const marrakechPaths: Record<Locale, string> = {
  fr: "/location-voiture-marrakech",
  en: "/car-rental-marrakech",
  ar: "/kiraa-sayyarat-marrakech",
  es: "/alquiler-coche-marrakech",
};

export const merzougaPaths: Record<Locale, string> = {
  fr: "/location-voiture-merzouga",
  en: "/car-rental-merzouga",
  ar: "/kiraa-sayyarat-merzouga",
  es: "/alquiler-coche-merzouga",
};

export const errachidiaPaths: Record<Locale, string> = {
  fr: "/location-voiture-errachidia",
  en: "/car-rental-errachidia",
  ar: "/kiraa-sayyarat-errachidia",
  es: "/alquiler-coche-errachidia",
};

export const oneWayPaths: Record<Locale, string> = {
  fr: "/location-voiture-aller-simple",
  en: "/one-way-car-rental",
  ar: "/kiraa-ittijah-wahid",
  es: "/alquiler-coche-solo-ida",
};

export const faqPaths: Record<Locale, string> = {
  fr: "/faq",
  en: "/car-rental-faq",
  ar: "/asila-kiraa",
  es: "/preguntas-frecuentes-alquiler",
};

export const conditionsPaths: Record<Locale, string> = {
  fr: "/conditions",
  en: "/rental-terms",
  ar: "/shurut-kiraa",
  es: "/condiciones-alquiler",
};

export const contactPaths: Record<Locale, string> = {
  fr: "/contact",
  en: "/contact-car-rental",
  ar: "/ittisal",
  es: "/contacto-alquiler",
};

export const blogPaths: Record<Locale, string> = {
  fr: "/blog",
  en: "/car-rental-blog",
  ar: "/mudawwana-kiraa",
  es: "/blog-alquiler-coches",
};

// Informational guide articles (one per locale, linked to each other via hreflang)
const guidePaths: Record<Locale, string> = {
  fr: "/guide-location-voiture-marrakech",
  en: "/car-rental-marrakech-guide",
  es: "/guia-alquiler-coche-marrakech",
  ar: "/dalil-kiraa-sayyarat-marrakech",
};

const localizedPathSets = [
  guidePaths,
  marrakechPaths,
  merzougaPaths,
  errachidiaPaths,
  oneWayPaths,
  faqPaths,
  conditionsPaths,
  contactPaths,
  blogPaths,
];

export function stripLocale(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] && locales.includes(parts[0] as Locale) && parts[0] !== defaultLocale) {
    return "/" + parts.slice(1).join("/") || "/";
  }
  return pathname || "/";
}

export function localizedPath(path: string, locale: Locale): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  if (locale === defaultLocale) return clean === "" ? "/" : clean;
  if (clean === "/") return `/${locale}`;
  return `/${locale}${clean}`;
}

export function marrakechPath(locale: Locale): string {
  return localizedPath(marrakechPaths[locale], locale);
}
export function merzougaPath(locale: Locale): string {
  return localizedPath(merzougaPaths[locale], locale);
}
export function errachidiaPath(locale: Locale): string {
  return localizedPath(errachidiaPaths[locale], locale);
}
export function oneWayPath(locale: Locale): string {
  return localizedPath(oneWayPaths[locale], locale);
}
export function faqPath(locale: Locale): string {
  return localizedPath(faqPaths[locale], locale);
}
export function conditionsPath(locale: Locale): string {
  return localizedPath(conditionsPaths[locale], locale);
}
export function contactPath(locale: Locale): string {
  return localizedPath(contactPaths[locale], locale);
}
export function blogPath(locale: Locale): string {
  return localizedPath(blogPaths[locale], locale);
}

/** Blog post under localized blog root */
export function blogPostPath(slug: string, locale: Locale): string {
  return localizedPath(`${blogPaths[locale]}/${slug}`, locale);
}

export function matchCityPaths(path: string): Record<Locale, string> | null {
  const clean = path.startsWith("/") ? path : `/${path}`;
  // exact page match
  for (const set of localizedPathSets) {
    if ((Object.values(set) as string[]).includes(clean)) return set;
  }
  // blog post: /blog/xxx or /car-rental-blog/xxx → map parent
  for (const loc of locales) {
    const root = blogPaths[loc];
    if (clean.startsWith(root + "/")) {
      const slug = clean.slice(root.length); // includes leading /
      // return synthetic set for this post
      return {
        fr: `${blogPaths.fr}${slug}`,
        en: `${blogPaths.en}${slug}`,
        ar: `${blogPaths.ar}${slug}`,
        es: `${blogPaths.es}${slug}`,
      };
    }
  }
  return null;
}

export function translatePath(pathname: string, targetLocale: Locale): string {
  const stripped = stripLocale(pathname);
  const set = matchCityPaths(stripped);
  if (set) return localizedPath(set[targetLocale], targetLocale);
  return localizedPath(stripped, targetLocale);
}

export function isLocale(s: string): s is Locale {
  return locales.includes(s as Locale);
}

export function isMarrakechPath(path: string): boolean {
  return matchCityPaths(path) === marrakechPaths;
}
export function isMerzougaPath(path: string): boolean {
  return matchCityPaths(path) === merzougaPaths;
}
export function isErrachidiaPath(path: string): boolean {
  return matchCityPaths(path) === errachidiaPaths;
}
