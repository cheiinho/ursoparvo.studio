import Link from "next/link";
import type { ServicesDict } from "@/content/dict/types";
import { projectBySlug, projectLink } from "@/data/projects";
import type { Lang } from "@/lib/i18n";

/** What can be asked for: what it is, what arrives, and the case that shows it. */
export default function Services({ lang, content: c }: { lang: Lang; content: ServicesDict }) {
  return (
    <>
      <div className="services">
        {c.items.map((item) => (
          <section key={item.title} className="services__item">
            <h3 className="type-h3">{item.title}</h3>
            <p className="type-corpo">{item.what}</p>
            <dl>
              <div>
                <dt className="type-nota text-secondary">{c.receiveLabel}</dt>
                <dd className="type-corpo">{item.receive}</dd>
              </div>
              <div>
                <dt className="type-nota text-secondary">{c.proofLabel}</dt>
                {item.proof.map((slug) => {
                  const project = projectBySlug(slug);
                  const link = projectLink(project, lang);
                  return (
                    <dd key={slug} className="type-corpo">
                      {link ? (
                        <Link {...link} className="text-link services__proof">
                          {project.title[lang]}
                        </Link>
                      ) : (
                        project.title[lang]
                      )}
                    </dd>
                  );
                })}
              </div>
            </dl>
          </section>
        ))}
      </div>
      <div className="start">
        <h3 className="type-h3">{c.start.title}</h3>
        <ol>
          {c.start.steps.map((step) => (
            <li key={step.title}>
              <h4 className="type-h5">{step.title}</h4>
              <p className="type-corpo text-secondary">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
