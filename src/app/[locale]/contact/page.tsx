import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/features/contact/contact-form";
import { isLocale, mapQuery, siteConfig } from "@/config/site";
import { getMessages } from "@/content/get-messages";
import { organization } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const messages = getMessages(locale);
  return pageMetadata({
    locale,
    path: "/contact/",
    title: messages.contact.title,
    description: messages.contact.intro,
  });
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const messages = getMessages(locale);
  const address = organization.address;
  return (
    <>
      <PageHeader
        locale={locale}
        title={messages.contact.title}
        lede={messages.contact.intro}
        crumbs={[{ href: "/", label: messages.nav.home }, { label: messages.contact.title }]}
      />
      <Container className="grid gap-8 py-12 lg:grid-cols-2">
        <address className="rounded-3xl bg-navy p-6 text-white not-italic">
          <p className="text-sm font-semibold tracking-[0.14em] text-gold uppercase">
            {messages.common.office}
          </p>
          <p className="mt-4 text-2xl font-semibold">{siteConfig.name}</p>
          <p className="mt-3 leading-7">
            {address.line1}
            <br />
            {address.city}, {address.state} {address.postalCode}
          </p>
          <p className="mt-4 text-sm text-white/75">{messages.common.noPhone}</p>
          <p className="text-sm text-white/75">{messages.common.noEmail}</p>
          <a
            className="mt-5 inline-block font-semibold text-gold"
            href={`https://maps.google.com/?q=${encodeURIComponent(mapQuery())}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {messages.common.map}
          </a>
        </address>
        <div>
          <h2 className="mb-4 font-display text-3xl">{messages.contact.formTitle}</h2>
          <ContactForm messages={messages} endpoint={siteConfig.contactEndpoint} />
        </div>
      </Container>
    </>
  );
}
