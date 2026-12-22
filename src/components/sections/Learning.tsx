import { Section } from "@/components/site/Section";
import { useContent } from "@/i18n/useContent";

export const Learning = () => {
  const { t } = useContent();
  return (
    <Section id="approfondissement" title={t.learning.title} intro={t.learning.intro}>
      <dl className="grid gap-x-10 gap-y-7 sm:grid-cols-2">
        {t.learning.topics.map((topic) => (
          <div key={topic.name} className="border-l-2 border-dashed border-warning/60 pl-5">
            <dt className="font-semibold leading-snug">{topic.name}</dt>
            <dd className="mt-1 text-muted-foreground">{topic.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
};
