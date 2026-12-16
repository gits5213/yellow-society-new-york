import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, withBasePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { documents, getPageMarkdown } from "@/lib/content";
import { Markdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/governance/",
    title: messages.governance.title,
    description: messages.governance.intro,
  });
}

export default async function GovernancePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const page = getPageMarkdown(locale, "governance");
  const constitutions = documents.filter((document) => document.category === "constitution");
  const primary =
    constitutions.find((document) => document.language === locale) ?? constitutions[0];
  const alternates = constitutions.filter((document) => document.id !== primary?.id);

  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.governance.title}
        lede={messages.governance.intro}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.governance.title }]}
      />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1fr_1fr]">
        <article>
          {locale === "bn" ? (
            <ApprovalNote>{messages.common.translationReview}</ApprovalNote>
          ) : null}
          <Markdown source={page.body} />
        </article>
        {primary ? (
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
              <h2 className="font-semibold">{primary.title[locale]}</h2>
              <a
                className="rounded-full bg-green px-4 py-2 text-sm font-semibold text-white"
                href={withBasePath(primary.file)}
                download
              >
                {messages.governance.openPdf}
              </a>
            </div>
            <iframe
              title={primary.title[locale]}
              src={withBasePath(primary.file)}
              className="h-[70vh] w-full"
            />
            {alternates.length > 0 ? (
              <div className="flex flex-wrap gap-3 border-t border-line px-4 py-3">
                <span className="text-sm font-semibold text-muted">
                  {messages.governance.otherPdf}
                </span>
                {alternates.map((document) => (
                  <a
                    key={document.id}
                    className="text-sm font-semibold text-green"
                    href={withBasePath(document.file)}
                  >
                    {document.title[locale]}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </Container>
    </>
  );
}
