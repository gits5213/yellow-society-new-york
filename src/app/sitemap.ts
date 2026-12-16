import type { MetadataRoute } from "next";
import { absoluteUrl, locales, localePath } from "@/config/site";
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
      url: absoluteUrl(localePath(locale, path)),
      lastModified: new Date("2026-12-16"),
      alternates: {
        languages: {
          en: absoluteUrl(localePath("en", path)),
          bn: absoluteUrl(localePath("bn", path)),
        },
      },
    })),
  );
}
