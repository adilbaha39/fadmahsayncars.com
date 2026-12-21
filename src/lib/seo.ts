import type { Metadata } from "next";
import {
  defaultLocale,
  locales,
  localizedPath,
  localeOg,
  matchCityPaths,
  type Locale,
} from "./i18n";

const BASE = "https://www.fadmahsayncars.com";

export function buildAlternates(path: string): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  const citySet = matchCityPaths(path);
  for (const loc of locales) {
    const p = citySet ? citySet[loc] : path;
    languages[loc] = `${BASE}${localizedPath(p, loc)}`;
  }
  languages["x-default"] = `${BASE}${localizedPath(
    citySet ? citySet[defaultLocale] : path,
    defaultLocale
  )}`;
  return {
    canonical: undefined,
    languages,
  };
}

export function pageMetadata(opts: {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const citySet = matchCityPaths(opts.path);
  const path = citySet ? citySet[opts.locale] : opts.path;
  const url = `${BASE}${localizedPath(path, opts.locale)}`;
  const alts = buildAlternates(path);
  return {
    title: opts.title,
    description: opts.description,
    alternates: {
      canonical: url,
      languages: alts?.languages,
    },
    openGraph: {
      title: opts.title,
      description: opts.description,
      url,
      locale: localeOg[opts.locale],
      siteName: "Fadma Hsayn Cars",
      type: "website",
      images: opts.image ? [opts.image] : ["/images/location-voiture-aeroport-maroc.webp"],
    },
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
    },
  };
}
