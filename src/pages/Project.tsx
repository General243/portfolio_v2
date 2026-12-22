import { ArrowLeft, ExternalLink, Github, ImageIcon } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TechList } from "@/components/site/TechList";
import { Button } from "@/components/ui/button";
import { projectIdFromSlug, projectIds, projects } from "@/content/projects";
import { projectPath, sectionPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";
import NotFound from "./NotFound";

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <section className="border-t py-8">
    <h2 className="mb-4 text-xl font-semibold">{title}</h2>
    {children}
  </section>
);

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc space-y-2 pl-5 leading-relaxed marker:text-primary">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

const Project = () => {
  const { lang, t } = useContent();
  const { slug } = useParams();
  const id = projectIdFromSlug(slug);
  if (!id) return <NotFound />;

  const meta = projects[id];
  const text = t.projects[id];
  const labels = t.projectPage;
  const nextId = projectIds[(projectIds.indexOf(id) + 1) % projectIds.length];

  return (
    <article className="container py-10 md:py-14">
      <Link
        to={sectionPath(lang, "projets")}
        className="inline-flex items-center gap-2 py-2 text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {labels.back}
      </Link>

      <header className="mb-12 mt-6 max-w-[52rem]">
        <p className="text-muted-foreground">{text.category}</p>
        <h1 className="project-title mt-2">{text.title}</h1>
        <p className="mt-5 text-lg leading-relaxed md:text-xl">{text.summary}</p>
      </header>

      <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 max-w-[46rem]">
          <Block title={labels.problem}>
            <p className="leading-relaxed">{text.problem}</p>
          </Block>
          <Block title={labels.objectives}>
            <List items={text.objectives} />
          </Block>
          <Block title={labels.architecture}>
            <dl className="overflow-hidden rounded-lg border bg-card">
              {text.architecture.map((part) => (
                <div key={part.name} className="grid gap-1 border-b p-4 last:border-b-0 sm:grid-cols-[11rem_1fr]">
                  <dt className="font-semibold text-primary">{part.name}</dt>
                  <dd>{part.role}</dd>
                </div>
              ))}
            </dl>
          </Block>
          <Block title={labels.features}>
            <List items={text.features} />
          </Block>
          {text.note && (
            <Block title={labels.scope}>
              <p className="leading-relaxed">{text.note}</p>
            </Block>
          )}
          <Block title={labels.screenshots}>
            {meta.screenshots.length > 0 ? (
              <ul className="grid gap-5">
                {meta.screenshots.map((shot) => (
                  <li key={shot.src}>
                    <img
                      src={shot.src}
                      width={shot.width}
                      height={shot.height}
                      alt={shot.alt[lang]}
                      loading="lazy"
                      decoding="async"
                      className="h-auto w-full rounded-lg border"
                    />
                  </li>
                ))}
              </ul>
            ) : (
              <p className="flex items-center gap-4 rounded-lg border border-dashed p-6 text-muted-foreground">
                <ImageIcon className="h-6 w-6 shrink-0" aria-hidden="true" /> {labels.noScreenshots}
              </p>
            )}
          </Block>
        </div>

        <aside className="order-first mb-10 h-fit space-y-6 border-t pt-8 lg:sticky lg:top-24 lg:order-none">
          {meta.live && (
            <Button asChild>
              <a href={meta.live} target="_blank" rel="noopener noreferrer">
                <ExternalLink aria-hidden="true" /> {labels.viewLive} <span className="sr-only">{t.ui.newTab}</span>
              </a>
            </Button>
          )}
          <div>
            <h2 className="mb-2 font-semibold">{labels.status}</h2>
            <StatusBadge status={meta.status} />
          </div>
          <div>
            <h2 className="mb-2 font-semibold">{labels.technologies}</h2>
            <TechList items={meta.stack} />
          </div>
          <div>
            <h2 className="mb-2 font-semibold">{labels.source}</h2>
            {meta.repo ? (
              <Button asChild variant="outline">
                <a href={meta.repo} target="_blank" rel="noopener noreferrer">
                  <Github aria-hidden="true" /> {labels.viewSource} <span className="sr-only">{t.ui.newTab}</span>
                </a>
              </Button>
            ) : (
              <p className="text-muted-foreground">{labels.noSource}</p>
            )}
          </div>
        </aside>
      </div>

      <nav aria-label={labels.next} className="mt-6 border-t pt-8">
        <p className="text-muted-foreground">{labels.next}</p>
        <Link
          to={projectPath(lang, projects[nextId].slug)}
          className="mt-1 inline-block text-xl font-semibold underline-offset-4 hover:text-primary hover:underline"
        >
          {t.projects[nextId].title}
        </Link>
      </nav>
    </article>
  );
};

export default Project;
