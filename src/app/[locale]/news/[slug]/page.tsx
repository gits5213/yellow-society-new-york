import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, locales } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { getNews, getNewsArticle } from "@/lib/content";
import { formatDate } from "@/lib/dates";
import { Markdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  const slugs = getNews("en").map((article) => article.slug);
  return locales.flatMap((locale) => slugs.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const article = getNewsArticle(locale, slug);
  if (!article) return {};
  return pageMetadata({
    locale,
    path: `/news/${slug}/`,
    title: article.title,
    description: article.summary,
  });
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const article = getNewsArticle(locale, slug);
  if (!article) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={formatDate(article.date, locale)}
        title={article.title}
        lede={article.summary}
        crumbs={[
          { href: "/", label: messages.nav.home },
          { href: "/news/", label: messages.nav.news },
          { label: article.title },
        ]}
      />
      <Container className="max-w-3xl py-12">
        {article.translationStatus !== "source" ? (
          <ApprovalNote>{messages.common.translationReview}</ApprovalNote>
        ) : null}
        <Markdown source={article.body} />
      </Container>
    </>
  );
}
