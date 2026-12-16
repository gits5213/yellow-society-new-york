import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, localePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { events, getNews } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

const paths = [
  ["home", "/"],
  ["about", "/about/"],
  ["leadership", "/leadership/"],
  ["former", "/leadership/former-presidents/"],
  ["membership", "/membership/"],
  ["directory", "/membership/directory/"],
  ["memorial", "/membership/in-memoriam/"],
  ["governance", "/governance/"],
  ["news", "/news/"],
  ["events", "/events/"],
  ["gallery", "/gallery/"],
  ["documents", "/documents/"],
  ["resources", "/resources/"],
  ["contact", "/contact/"],
  ["privacy", "/privacy/"],
] as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/sitemap/",
    title: messages.sitemap.title,
    description: messages.sitemap.title,
  });
}

export default async function SitemapPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const articles = getNews(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.sitemap.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.sitemap.title }]}
      />
      <Container className="grid gap-8 py-12 md:grid-cols-3">
        <ul className="space-y-2">
          {paths.map(([key, href]) => (
            <li key={href}>
              <Link href={localePath(locale, href)} className="font-semibold hover:text-green">
                {messages.nav[key]}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {articles.map((article) => (
            <li key={article.slug}>
              <Link
                href={localePath(locale, `/news/${article.slug}/`)}
                className="hover:text-green"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-2">
          {events.map((event) => (
            <li key={event.id}>
              <Link
                href={localePath(locale, `/events/${event.slug}/`)}
                className="hover:text-green"
              >
                {event.title[locale]}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
