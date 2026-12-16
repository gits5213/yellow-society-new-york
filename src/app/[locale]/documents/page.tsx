import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { DocumentLibrary } from "@/features/documents/document-library";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { documents } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/documents/",
    title: messages.documents.title,
    description: messages.documents.title,
  });
}

export default async function DocumentsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.documents.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.documents.title }]}
      />
      <Container className="py-12">
        <DocumentLibrary documents={documents} locale={locale} messages={messages} />
      </Container>
    </>
  );
}
