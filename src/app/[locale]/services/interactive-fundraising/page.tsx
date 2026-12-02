import type { Metadata } from "next";
import { CmsImage } from "@/components/cms-image";
import { ExternalLink } from "@/components/external-link";
import { Header } from "@/components/header";
import { Footer } from "@/components/sections";
import { fundraisingService } from "@/content/fundraising-service";
import { projectImages } from "@/content/project-images";
import { company, fundraisingServicePath, locales, translate, type Locale } from "@/content/site";

type Props = { params: Promise<{ locale: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const { title, description } = fundraisingService[locale];
  const canonical = `/${locale}${fundraisingServicePath}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}${fundraisingServicePath}`])),
    },
    openGraph: { title, description, url: canonical, images: ["/projects/xmsdonate/christmas.webp"] },
  };
}

export default async function FundraisingServicePage({ params }: Props) {
  const { locale } = await params;
  const copy = fundraisingService[locale];
  const tree = projectImages.Treedonator;

  return (
    <>
      <a href="#main" className="skip-link">{translate(locale, "Skip to content", "Zum Inhalt springen")}</a>
      <Header locale={locale} />
      <main id="main" tabIndex={-1} className="fundraising-service">
        <a className="plain-link" href={`/${locale}#leistungen`}>← {copy.home}</a>
        <header className="fundraising-service-intro">
          <h1>{copy.title}</h1>
          <p>{copy.intro}</p>
          <a className="pill" href="#fundraising-contact">{copy.contact} <span aria-hidden="true">→</span></a>
        </header>
        <section className="fundraising-service-section" aria-labelledby="fundraising-benefits">
          <h2 id="fundraising-benefits">{copy.benefitsTitle}</h2>
          <div className="fundraising-service-benefits">
            {copy.benefits.map(([title, text]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="fundraising-service-section" aria-labelledby="fundraising-examples">
          <h2 id="fundraising-examples">{copy.examples}</h2>
          <div className="fundraising-service-examples">
            <article>
              <CmsImage url="/projects/xmsdonate/christmas.webp" alt={copy.imageAlt} aspectRatio={2} sizes="(max-width: 720px) 90vw, 45vw" />
              <h3>XMSdonate</h3>
              <p>{copy.xms}</p>
              <a className="plain-link" href={`/${locale}#xmsdonate`}>{copy.tryDemo} <span aria-hidden="true">→</span></a>
            </article>
            <article>
              <CmsImage url={tree.url} alt={tree.alt[locale]} aspectRatio={2} sizes="(max-width: 720px) 90vw, 45vw" />
              <h3>TREEDONATOR</h3>
              <p>{copy.tree}</p>
              <a className="plain-link" href={`/${locale}/projects/treedonator`}>{copy.treeCase} <span aria-hidden="true">→</span></a>
            </article>
          </div>
        </section>
        <section id="fundraising-contact" className="fundraising-service-contact" aria-labelledby="fundraising-contact-title">
          <h2 id="fundraising-contact-title">{copy.contact}</h2>
          <p>{copy.contactText}</p>
          <ExternalLink className="pill" href={company.booking} locale={locale}>
            {translate(locale, "Book a 15-min call", "15-Min-Gespräch buchen")} <span aria-hidden="true">↗</span>
          </ExternalLink>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
