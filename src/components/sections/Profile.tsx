import { Section } from "@/components/site/Section";
import { useContent } from "@/i18n/useContent";

export const Profile = () => {
  const { t } = useContent();
  const { profile } = t;
  return (
    <Section id="profil" title={profile.title}>
      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed">
          {profile.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className="text-base text-muted-foreground">
            {profile.languages}
          </p>
        </div>
        <div>
          <h3 className="text-xl font-semibold">{profile.educationTitle}</h3>
          <ol className="mt-5 space-y-6 border-l pl-6">
            {profile.education.map((item) => (
              <li key={item.degree} className="timeline-item">
                <p className="text-muted-foreground">{item.period}</p>
                <p className="mt-1 font-medium leading-snug">{item.degree}</p>
                {item.detail && <p className="mt-1 text-primary">{item.detail}</p>}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
};
