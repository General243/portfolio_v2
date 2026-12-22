import { Award, ExternalLink } from "lucide-react";
import { Section } from "@/components/site/Section";
import { certificationIds, certifications } from "@/content/projects";
import { useContent } from "@/i18n/useContent";

export const Certifications = () => {
  const { t } = useContent();
  return (
    <Section id="certifications" title={t.certifications.title}>
      <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {certificationIds.map((id) => {
          const { name, issuer, credentialUrl } = certifications[id];
          return (
            <li key={id} className="flex flex-col rounded-lg border bg-card p-6">
              <Award className="h-6 w-6 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold leading-snug">{name}</h3>
              <p className="mb-5 mt-1 text-muted-foreground">
                {t.certifications.issuedBy} {issuer}
              </p>
              {credentialUrl ? (
                <a
                  href={credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-2 text-primary underline-offset-4 hover:underline"
                >
                  {t.certifications.verify} <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="sr-only">
                    {name} {t.ui.newTab}
                  </span>
                </a>
              ) : (
                <p className="mt-auto border-t border-dashed pt-4 text-sm text-muted-foreground">
                  {t.certifications.pending}
                </p>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
};
