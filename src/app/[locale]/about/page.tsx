import { notFound } from "next/navigation";
import { ApprovalNote } from "@/components/common/approval-note";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { Markdown } from "@/lib/markdown";
import { getPageMarkdown } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/about/",
    title: messages.about.title,
    description: messages.about.constitutionIntro,
  });
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const page = getPageMarkdown(locale, "about");

  return (
    <>
      <PageHeader
        locale={locale}
        eyebrow={messages.about.eyebrow}
        title={messages.about.title}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.about.title }]}
      />
      <Container className="grid gap-10 py-12 lg:grid-cols-[1.4fr_0.8fr]">
        <article>
          {locale === "bn" ? (
            <ApprovalNote>{messages.common.translationReview}</ApprovalNote>
          ) : null}
          <Markdown source={page.body} />
        </article>
        <aside className="space-y-6">
          <section className="rounded-3xl bg-navy p-6 text-white">
            <h2 className="font-display text-2xl text-gold">{messages.about.timelineTitle}</h2>
            <ul className="mt-4 space-y-3 text-sm leading-6 text-white/85">
              {messages.about.timeline.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="rounded-3xl border border-line bg-white p-6">
            <h2 className="font-display text-2xl">{messages.about.constitutionTitle}</h2>
            <p className="mt-2 text-sm text-muted">{messages.about.constitutionIntro}</p>
            <p className="mt-3 leading-7">{messages.about.constitutionName}</p>
            <p className="mt-2 leading-7">{messages.about.constitutionScope}</p>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-7">
              {messages.about.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </aside>
      </Container>
    </>
  );
}
