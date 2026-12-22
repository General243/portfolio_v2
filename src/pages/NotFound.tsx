import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { homePath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";

const NotFound = () => {
  const { lang, t } = useContent();
  return (
    <div className="container flex min-h-[60vh] flex-col items-start justify-center py-16">
      <h1 className="project-title">{t.notFound.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t.notFound.text}</p>
      <Button asChild size="lg" className="mt-8">
        <Link to={homePath(lang)}>{t.notFound.link}</Link>
      </Button>
    </div>
  );
};

export default NotFound;
