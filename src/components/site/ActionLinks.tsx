import { Download, Github, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { useContent } from "@/i18n/useContent";

/** Bouton visible mais inactif, pour un lien pas encore fourni dans `config/site.ts`. */
const Pending = ({ children, size }: { children: React.ReactNode; size?: "lg" | "default" }) => (
  <Button
    type="button"
    size={size}
    variant="outline"
    aria-disabled="true"
    className="cursor-default border-dashed text-muted-foreground hover:bg-background hover:text-muted-foreground"
  >
    {children}
  </Button>
);

export const CvButton = ({ size = "lg" }: { size?: "lg" | "default" }) => {
  const { lang, t } = useContent();
  const href = site.cv[lang];
  if (!href)
    return (
      <Pending size={size}>
        <Download aria-hidden="true" /> {t.ui.cvPending}
      </Pending>
    );
  return (
    <Button asChild size={size} variant="outline">
      <a href={href} download>
        <Download aria-hidden="true" /> {t.ui.downloadCv}
      </a>
    </Button>
  );
};

export const ProfileLinks = () => {
  const { t } = useContent();
  return (
    <>
      <Button asChild variant="outline">
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          <Github aria-hidden="true" /> GitHub <span className="sr-only">{t.ui.newTab}</span>
        </a>
      </Button>
      {site.linkedin ? (
        <Button asChild variant="outline">
          <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
            <Linkedin aria-hidden="true" /> LinkedIn <span className="sr-only">{t.ui.newTab}</span>
          </a>
        </Button>
      ) : (
        <Pending>
          <Linkedin aria-hidden="true" /> {t.ui.linkedinPending}
        </Pending>
      )}
    </>
  );
};
