import Link from "next/link";
import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale, localePath, withBasePath } from "@/config/site";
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
    path: "/membership/",
    title: messages.membership.title,
    description: messages.home.membershipBody,
  });
}

export default async function MembershipPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const page = getPageMarkdown(locale, "membership");

  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.membership.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.membership.title }]}
      />
      <Container className="grid gap-8 py-12 lg:grid-cols-[1.3fr_0.7fr]">
        <article>
          {locale === "bn" ? (
            <ApprovalNote>{messages.common.translationReview}</ApprovalNote>
          ) : null}
          <Markdown source={page.body} />
        </article>
        <aside className="space-y-3">
          <Link
            className="block rounded-2xl bg-green px-5 py-4 font-semibold text-white"
            href={localePath(locale, "/membership/directory/")}
          >
            {messages.nav.directory}
          </Link>
          <Link
            className="block rounded-2xl border border-line bg-white px-5 py-4 font-semibold"
            href={localePath(locale, "/membership/in-memoriam/")}
          >
            {messages.nav.memorial}
          </Link>
          <a
            className="block rounded-2xl border border-line bg-white px-5 py-4 font-semibold"
            href={withBasePath("/documents/forms/membership-upgrade-24jul26.pdf")}
          >
            {messages.membership.form}
          </a>
          <Link
            className="block rounded-2xl border border-line bg-white px-5 py-4 font-semibold"
            href={localePath(locale, "/governance/")}
          >
            {messages.nav.governance}
          </Link>
        </aside>
      </Container>
    </>
  );
}
