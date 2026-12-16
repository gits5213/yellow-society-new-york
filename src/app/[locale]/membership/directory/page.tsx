import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { MemberDirectory } from "@/features/membership/member-directory";
import { isLocale } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { members } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/membership/directory/",
    title: messages.membership.directoryTitle,
    description: messages.membership.directoryIntro,
  });
}

export default async function DirectoryPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.membership.directoryTitle}
        lede={messages.membership.directoryIntro}
        crumbs={[
          { href: "/", label: messages.nav.home },
          { href: "/membership/", label: messages.nav.membership },
          { label: messages.membership.directoryTitle },
        ]}
      />
      <Container className="py-12">
        <MemberDirectory members={members} messages={messages} />
      </Container>
    </>
  );
}
