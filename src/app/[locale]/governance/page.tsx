import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, withBasePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { currentCommittee, documents, getPageMarkdown } from "@/lib/content";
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
  const constitution = documents.find((document) => document.id === "constitution-bn");
  const offices = Array.from(
    new Set(currentCommittee().members.map((member) => member.role[locale])),
  );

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
          <ApprovalNote>
            <p className="mt-4">{messages.governance.missingEnglish}</p>
          </ApprovalNote>
          <h2 className="mt-8 font-display text-2xl">{messages.governance.offices}</h2>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-navy-soft">
            {offices.map((office) => (
              <li key={office}>{office}</li>
            ))}
          </ul>
        </article>
        {constitution ? (
          <div className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
              <h2 className="font-semibold">{constitution.title[locale]}</h2>
              <a
                className="rounded-full bg-green px-4 py-2 text-sm font-semibold text-white"
                href={withBasePath(constitution.file)}
                download
              >
                {messages.common.download}
              </a>
            </div>
            <iframe
              title={constitution.title[locale]}
              src={withBasePath(constitution.file)}
              className="h-[70vh] w-full"
            />
          </div>
        ) : null}
      </Container>
    </>
  );
}
