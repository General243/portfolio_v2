import { MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { CvButton, ProfileLinks } from "@/components/site/ActionLinks";
import { Topology } from "@/components/site/Topology";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";
import { sectionPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";

export const Hero = () => {
  const { lang, t } = useContent();
  return (
    <section className="container grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <h1 className="hero-title">{site.name}</h1>
        <p className="mt-4 text-xl font-medium text-primary md:text-2xl">{site.jobTitle}</p>
        <p className="mt-6 max-w-[36rem] text-lg leading-relaxed">{t.hero.intro}</p>
        <p className="mt-5 flex items-center gap-2 text-muted-foreground">
          <MapPin className="h-4 w-4" aria-hidden="true" /> {t.hero.location}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to={sectionPath(lang, "projets")}>{t.ui.viewProjects}</Link>
          </Button>
          <CvButton />
        </div>
        <div className="mt-3 flex flex-wrap gap-3">
          <ProfileLinks />
        </div>
      </div>
      <div className="mx-auto w-full max-w-[34rem]">
        <Topology />
      </div>
    </section>
  );
};
