import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { getPageMarkdown } from "@/lib/content";
import { Markdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/privacy/",
    title: messages.privacy.title,
    description: messages.privacy.flag,
  });
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const page = getPageMarkdown(locale, "privacy");
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.privacy.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.privacy.title }]}
      />
      <Container className="max-w-3xl space-y-6 py-12">
        <ApprovalNote>{messages.privacy.flag}</ApprovalNote>
        <Markdown source={page.body} />
      </Container>
    </>
  );
}
