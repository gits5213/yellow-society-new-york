import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, withBasePath } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { getPageMarkdown, resources } from "@/lib/content";
import { Markdown } from "@/lib/markdown";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/resources/",
    title: messages.resources.title,
    description: messages.resources.verify,
  });
}

export default async function ResourcesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const page = getPageMarkdown(locale, "resources");
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.resources.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.resources.title }]}
      />
      <Container className="space-y-6 py-12">
        {locale === "bn" ? <ApprovalNote>{messages.common.translationReview}</ApprovalNote> : null}
        <Markdown source={page.body} />
        <ul className="grid gap-4">
          {resources.map((resource) => (
            <li key={resource.id} className="rounded-3xl border border-line bg-white p-5">
              <h2 className="font-display text-2xl">{resource.title[locale]}</h2>
              <p className="mt-2 leading-7 text-navy-soft">{resource.description[locale]}</p>
              {resource.verifyBeforeUse ? (
                <p className="mt-3 text-sm font-semibold text-red">{messages.resources.verify}</p>
              ) : null}
              <a
                className="mt-4 inline-block font-semibold text-green"
                href={withBasePath(resource.href)}
                {...(resource.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {messages.common.view}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
