import { Link } from "react-router-dom";
import { Section } from "@/components/site/Section";
import { TechList } from "@/components/site/TechList";
import { projects, skillIds, skillProjects } from "@/content/projects";
import { projectPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";

export const Skills = () => {
  const { lang, t } = useContent();
  return (
    <Section id="competences" title={t.skills.title} intro={t.skills.intro}>
      <ul className="divide-y">
        {skillIds.map((id) => {
          const group = t.skills.groups[id];
          return (
            <li key={id} className="grid gap-3 py-6 first:pt-0 md:grid-cols-[12rem_minmax(0,1fr)]">
              <h3 className="text-lg font-semibold">{group.name}</h3>
              <div>
                <TechList items={group.items} />
                {skillProjects[id].length > 0 && (
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {t.skills.appliedIn}{" "}
                    {skillProjects[id].map((projectId, index) => (
                      <span key={projectId}>
                        {index > 0 && ", "}
                        <Link
                          to={projectPath(lang, projects[projectId].slug)}
                          className="text-foreground underline decoration-muted-foreground/50 underline-offset-4 hover:text-primary"
                        >
                          {t.projects[projectId].title}
                        </Link>
                      </span>
                    ))}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
