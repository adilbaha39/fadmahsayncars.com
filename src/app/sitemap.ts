import { MetadataRoute } from "next";
import { cars } from "@/data/cars";
import {
  locales,
  localizedPath,
  marrakechPaths,
  merzougaPaths,
  errachidiaPaths,
  oneWayPaths,
  faqPaths,
  conditionsPaths,
  contactPaths,
  blogPaths,
  type Locale,
} from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.fadmahsayncars.com";
  const now = new Date();

  const pathSets = [
    marrakechPaths,
    merzougaPaths,
    errachidiaPaths,
    oneWayPaths,
    faqPaths,
    conditionsPaths,
    contactPaths,
    blogPaths,
  ];

  const blogSlugs = ["marrakech-merzouga", "errachidia-merzouga"];

  const entries: MetadataRoute.Sitemap = [];

  // Home
  for (const locale of locales) {
    entries.push({
      url: `${base}${localizedPath("/", locale)}`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    });
  }

  for (const set of pathSets) {
    for (const locale of locales) {
      entries.push({
        url: `${base}${localizedPath(set[locale as Locale], locale)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.85,
      });
    }
  }

  // Blog posts under localized blog root
  for (const locale of locales) {
    for (const slug of blogSlugs) {
      const path = `${blogPaths[locale as Locale]}/${slug}`;
      entries.push({
        url: `${base}${localizedPath(path, locale)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
      });
    }
  }

  // Spanish guide article (informational, targets "alquiler de coches en Marrakech")
  entries.push({
    url: `${base}${localizedPath("/guia-alquiler-coche-marrakech", "es")}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  // Arabic guide article (informational)
  entries.push({
    url: `${base}${localizedPath("/dalil-kiraa-sayyarat-marrakech", "ar")}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  // English guide article (informational)
  entries.push({
    url: `${base}${localizedPath("/car-rental-marrakech-guide", "en")}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  // French guide article (informational)
  entries.push({
    url: `${base}${localizedPath("/guide-location-voiture-marrakech", "fr")}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  });

  // Vehicles (shared slug)
  for (const locale of locales) {
    for (const c of cars) {
      entries.push({
        url: `${base}${localizedPath(`/vehicules/${c.slug}`, locale)}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.7,
      });
    }
  }

  return entries;
}
