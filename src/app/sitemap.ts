import type { MetadataRoute } from "next";
import { locales, localePath, siteConfig } from "@/config/site";
import { events, getNews } from "@/lib/content";

const paths = [
  "/",
  "/about/",
  "/leadership/",
  "/leadership/former-presidents/",
  "/membership/",
  "/membership/directory/",
  "/membership/in-memoriam/",
  "/governance/",
  "/news/",
  "/events/",
  "/gallery/",
  "/documents/",
  "/resources/",
  "/contact/",
  "/privacy/",
  "/sitemap/",
];

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const news = getNews("en").map((article) => `/news/${article.slug}/`);
  const eventPaths = events.map((event) => `/events/${event.slug}/`);
  return [...paths, ...news, ...eventPaths].flatMap((path) =>
    locales.map((locale) => ({
      url: new URL(localePath(locale, path), siteConfig.url).toString(),
      lastModified: new Date("2026-12-16"),
      alternates: {
        languages: {
          en: new URL(localePath("en", path), siteConfig.url).toString(),
          bn: new URL(localePath("bn", path), siteConfig.url).toString(),
        },
      },
    })),
  );
}
