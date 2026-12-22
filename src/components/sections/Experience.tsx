import { Link } from "react-router-dom";
import { Section } from "@/components/site/Section";
import { Button } from "@/components/ui/button";
import { projects } from "@/content/projects";
import { projectPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";

export const Experience = () => {
  const { lang, t } = useContent();
  const { experience } = t;
  return (
    <Section id="experience" title={experience.title}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="text-2xl font-semibold">{experience.company}</h3>
        <p className="text-muted-foreground">{experience.duration}</p>
      </div>
      <p className="mt-4 max-w-[46rem] text-lg leading-relaxed">{experience.project}</p>
      <h4 className="mt-8 font-semibold">{experience.worksTitle}</h4>
      <dl className="mt-3 grid gap-x-10 sm:grid-cols-2">
        {experience.works.map((work) => (
          <div key={work.name} className="border-t py-4">
            <dt className="font-medium">{work.name}</dt>
            <dd className="mt-1 text-muted-foreground">{work.detail}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-muted-foreground">{experience.note}</p>
      <Button asChild variant="outline" className="mt-6">
        <Link to={projectPath(lang, projects.threatPlatform.slug)}>{experience.link}</Link>
      </Button>
    </Section>
  );
};
