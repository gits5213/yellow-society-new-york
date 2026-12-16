import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { NewsList } from "@/features/news/news-list";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { getNews } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/news/",
    title: messages.news.title,
    description: messages.news.title,
  });
}

export default async function NewsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.news.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.news.title }]}
      />
      <Container className="py-12">
        <NewsList articles={getNews(locale)} locale={locale} messages={messages} />
      </Container>
    </>
  );
}
