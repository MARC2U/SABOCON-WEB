import { FundraisingDemo } from "./fundraising-demo";
import { CmsImage } from "./cms-image";
import { ExternalLink } from "./external-link";
import { featuredProjects } from "@/content/featured-projects";
import type { Locale } from "@/content/site";

export const projectLabels = {
  en: { details: "Project details", visit: "Visit project", title: "Selected projects", all: "More projects", contact: "Discuss a similar project", work: "SABOCON’s contribution" },
  de: { details: "Mehr zum Projekt", visit: "Projektwebsite öffnen", title: "Ausgewählte Projekte", all: "Weitere Projekte", contact: "Ein ähnliches Projekt besprechen", work: "Der Beitrag von SABOCON" },
  fr: { details: "En savoir plus", visit: "Voir le site du projet", title: "Projets sélectionnés", all: "Autres projets", contact: "Discuter d’un projet similaire", work: "La contribution de SABOCON" },
};

export function FeaturedWork({ locale }: { locale: Locale }) {
  const labels = projectLabels[locale];
  return (
    <section id="work" className="work section-block featured-work" aria-labelledby="featured-title">
      <div className="work-top">
        <h2 id="featured-title" data-text-motion="">{labels.title}</h2>
        <a className="pill" href={`/${locale}/projects`}>{labels.all} <span aria-hidden="true">→</span></a>
      </div>
      <div className="featured-projects">
        {featuredProjects.map(({ slug, name, image, line, description, url }, index) => (
          <article key={slug} className={index === 0 ? "featured-project-lead" : undefined}>
            <a className="featured-project" href={`/${locale}/projects/${slug}`}>
              <div className="featured-project-art" data-scroll-motion="project">
                <CmsImage
                  stretch
                  url={image.url}
                  alt={image.alt[locale]}
                  sizes={index === 0 ? "(max-width: 1600px) 92vw, 1440px" : "(max-width: 760px) 90vw, (max-width: 1600px) 30vw, 460px"}
                />
              </div>
              <div className="featured-project-copy">
                <h3>{name} <span aria-hidden="true">↗</span></h3>
                <p>{line[locale]}</p>
              </div>
            </a>
            <details className="featured-project-details">
              <summary data-sound-cue="disclosure">{labels.details}<span aria-hidden="true" /></summary>
              <p>{description[locale]}</p>
            </details>
            {url && (
              <ExternalLink className="plain-link" href={url} locale={locale}>
                {labels.visit} <span aria-hidden="true">↗</span>
              </ExternalLink>
            )}
          </article>
        ))}
      </div>
      <FundraisingDemo locale={locale} />
    </section>
  );
}
