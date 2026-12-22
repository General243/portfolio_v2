import { ExternalLink, Github, type LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";
import { Section } from "@/components/site/Section";
import { StatusBadge } from "@/components/site/StatusBadge";
import { TechList } from "@/components/site/TechList";
import { otherIds, otherProjects, projectIds, projects, type ProjectId } from "@/content/projects";
import { projectPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";
import { cn } from "@/lib/utils";

const ProjectRow = ({ id, featured }: { id: ProjectId; featured: boolean }) => {
  const { lang, t } = useContent();
  const meta = projects[id];
  const text = t.projects[id];
  return (
    <li
      className={cn(
        "group relative transition-colors",
        featured ? "rounded-lg border bg-card p-6 hover:border-primary/60 md:p-8" : "border-b py-7",
      )}
    >
      <article>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">{text.category}</p>
          <StatusBadge status={meta.status} />
        </div>
        <h3 className={cn("mt-2 font-semibold leading-tight", featured ? "text-2xl md:text-3xl" : "text-xl")}>
          <Link
            to={projectPath(lang, meta.slug)}
            className="underline-offset-4 after:absolute after:inset-0 group-hover:text-primary group-hover:underline"
          >
            {text.title}
          </Link>
        </h3>
        <p className={cn("mt-3 max-w-[46rem] leading-relaxed", featured ? "text-lg" : "text-muted-foreground")}>
          {text.summary}
        </p>
        <TechList items={meta.stack} className="mt-4" />
      </article>
    </li>
  );
};

const OtherLink = ({
  href,
  icon: Icon,
  label,
  title,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  title: string;
}) => {
  const { t } = useContent();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
    >
      <Icon className="h-4 w-4" aria-hidden="true" /> {label}{" "}
      <span className="sr-only">
        {title} {t.ui.newTab}
      </span>
    </a>
  );
};

export const Projects = () => {
  const { t } = useContent();
  const section = t.projectsSection;
  return (
    <Section id="projets" title={section.title} intro={section.intro}>
      <ul>
        {projectIds.map((id, index) => (
          <ProjectRow key={id} id={id} featured={index === 0} />
        ))}
      </ul>

      <h3 className="mt-14 text-2xl font-semibold">{section.othersTitle}</h3>
      <p className="mt-2 text-muted-foreground">{section.othersIntro}</p>
      <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2">
        {otherIds.map((id) => {
          const { live, repo, stack } = otherProjects[id];
          const text = t.others[id];
          return (
            <li key={id}>
              <p className="text-sm text-muted-foreground">{text.category}</p>
              <h4 className="mt-1 text-lg font-semibold">{text.title}</h4>
              <p className="mt-2 text-muted-foreground">{text.features.join(", ")}.</p>
              <TechList items={stack} className="mt-3" />
              {live && <OtherLink href={live} icon={ExternalLink} label={t.projectPage.viewLive} title={text.title} />}
              {repo && <OtherLink href={repo} icon={Github} label={t.projectPage.viewSource} title={text.title} />}
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
