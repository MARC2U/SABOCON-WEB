import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CmsImage } from "@/components/cms-image";
import { ExternalLink } from "@/components/external-link";
import { Header } from "@/components/header";
import { Footer } from "@/components/sections";
import { featuredProjects } from "@/content/featured-projects";
import { fundraisingService } from "@/content/fundraising-service";
import { getServicePath, servicePages } from "@/content/service-pages";
import { company, fundraisingServicePath, locales, services, translate, type Locale } from "@/content/site";

type Props = { params: Promise<{ locale: Locale; slug: string }> };
export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

function getService(slug: string) {
  const service = services.find((item) => item.slug === slug);
  if (!service) notFound();
  return { ...servicePages[service.slug], image: service.image };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const { copy, image } = getService(slug);
  const { title, description } = copy[locale];
  const path = getServicePath(slug);
  const canonical = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical,
      languages: Object.fromEntries(locales.map((language) => [language, `/${language}${path}`])),
    },
    openGraph: { title, description, url: canonical, type: "website", images: [image] },
  };
}

const labels = {
  de: { deliverables: "Was wir für euch umsetzen", examples: "Passende Referenzen", projects: "Beispiele für digitale Abläufe", listen: "Klangbeispiele anhören", contact: "Euer Projekt besprechen" },
  en: { deliverables: "What we can deliver", examples: "Related work", projects: "Examples of digital workflows", listen: "Listen to sound examples", contact: "Discuss your project" },
  fr: { deliverables: "Ce que nous réalisons pour vous", examples: "Références", projects: "Exemples de processus numériques", listen: "Écouter les exemples sonores", contact: "Parlons de votre projet" },
};

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params;
  const { copy, image, projects } = getService(slug);
  const text = copy[locale];
  const label = labels[locale];
  const related = featuredProjects.filter((project) => projects.includes(project.slug));
  const serviceCopy = fundraisingService[locale];

  return (
    <>
      <a href="#main" className="skip-link">{translate(locale, "Skip to content", "Zum Inhalt springen")}</a>
      <Header locale={locale} />
      <main id="main" tabIndex={-1} className="fundraising-service service-detail">
        <a className="plain-link" href={`/${locale}#leistungen`}>← {serviceCopy.home}</a>
        <header className="fundraising-service-intro service-detail-intro">
          <div>
            <h1>{text.title}</h1>
            <p>{text.description}</p>
            <a className="pill" href="#service-contact">{label.contact} <span aria-hidden="true">→</span></a>
          </div>
          <CmsImage url={image} alt="" sizes="(max-width: 720px) 90vw, 35vw" />
        </header>
        <section className="fundraising-service-section" aria-labelledby="service-question">
          <h2 id="service-question">{text.question}</h2>
          <p>{text.answer}</p>
          <h3>{label.deliverables}</h3>
          <ul>{text.deliverables.map((item) => <li key={item}>{item}</li>)}</ul>
        </section>
        <section className="fundraising-service-section" aria-labelledby="service-examples">
          <h2 id="service-examples">{slug === "ai-and-automation" ? label.projects : label.examples}</h2>
          <div className="fundraising-service-examples">
            {related.map((project) => (
              <article key={project.slug}>
                <CmsImage url={project.image.url} alt={project.image.alt[locale]} sizes="(max-width: 720px) 90vw, 45vw" />
                <h3><a href={`/${locale}/projects/${project.slug}`}>{project.name} <span aria-hidden="true">↗</span></a></h3>
                <p>{project.line[locale]}</p>
              </article>
            ))}
            {slug === "sonic-branding" && (
              <article>
                <CmsImage url="/visuals/sound-experience.webp" alt="" sizes="(max-width: 720px) 90vw, 45vw" />
                <h3>SABOCON Sound Scouts</h3>
                <p><a className="plain-link" href={`/${locale}#sound`}>{label.listen} <span aria-hidden="true">→</span></a></p>
              </article>
            )}
          </div>
          {slug === "web-design-and-applications" && (
            <a className="plain-link fundraising-service-home-link" href={`/${locale}${fundraisingServicePath}`}>
              {serviceCopy.title} <span aria-hidden="true">→</span>
            </a>
          )}
        </section>
        <section id="service-contact" className="fundraising-service-contact" aria-labelledby="service-contact-title">
          <h2 id="service-contact-title">{label.contact}</h2>
          <div className="contact-actions">
            <ExternalLink className="pill" href={company.booking} locale={locale}>
              {translate(locale, "Book a 15-min call", "15-Min-Gespräch buchen")} <span aria-hidden="true">↗</span>
            </ExternalLink>
            <a className="contact-email" href={`mailto:${company.email}`}>{company.email}</a>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
