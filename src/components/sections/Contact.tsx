import { Mail, Phone } from "lucide-react";
import { CvButton, ProfileLinks } from "@/components/site/ActionLinks";
import { Section } from "@/components/site/Section";
import { site } from "@/config/site";
import { useContent } from "@/i18n/useContent";

export const Contact = () => {
  const { t } = useContent();
  const linkClass = "text-lg font-medium underline-offset-4 hover:text-primary hover:underline sm:text-xl";
  return (
    <Section id="contact" title={t.contact.title}>
      <p className="text-lg">{t.contact.text}</p>
      <ul className="mt-3 space-y-1 text-xl font-semibold md:text-2xl">
        {t.contact.roles.map((role) => (
          <li key={role}>{role}</li>
        ))}
      </ul>
      <p className="mt-4 text-muted-foreground">{t.contact.availability}</p>
      <address className="mt-10 grid gap-6 not-italic sm:grid-cols-2">
        <p>
          <span className="mb-1 flex items-center gap-2 text-muted-foreground">
            <Mail className="h-4 w-4" aria-hidden="true" /> {t.ui.email}
          </span>
          <a href={`mailto:${site.email}`} className={linkClass}>
            {site.email}
          </a>
        </p>
        <p>
          <span className="mb-1 flex items-center gap-2 text-muted-foreground">
            <Phone className="h-4 w-4" aria-hidden="true" /> {t.ui.phone}
          </span>
          <a href={site.phone.href} className={linkClass}>
            {site.phone.label}
          </a>
        </p>
      </address>
      <div className="mt-8 flex flex-wrap gap-3">
        <CvButton size="default" />
        <ProfileLinks />
      </div>
    </Section>
  );
};
