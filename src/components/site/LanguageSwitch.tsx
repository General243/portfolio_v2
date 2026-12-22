import { Link, useLocation, useNavigate } from "react-router-dom";
import { LANGS, translatePath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";
import { cn } from "@/lib/utils";

const names = { fr: "Français", en: "English" } as const;

export const LanguageSwitch = ({ className }: { className?: string }) => {
  const { lang, t } = useContent();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  return (
    <nav aria-label={t.ui.language} className={cn("flex rounded-md border p-0.5", className)}>
      {LANGS.map((l) => {
        const to = translatePath(pathname, l);
        return (
          <Link
            key={l}
            to={to}
            lang={l}
            hrefLang={l}
            aria-label={names[l]}
            aria-current={l === lang ? "true" : undefined}
            onClick={(event) => {
              if (event.metaKey || event.ctrlKey || event.shiftKey) return;
              // Conserve la section affichée en changeant de langue.
              event.preventDefault();
              navigate({ pathname: to, hash: window.location.hash }, { state: { keepScroll: true } });
            }}
            className={cn(
              "flex h-9 min-w-10 items-center justify-center rounded px-2 text-sm font-medium transition-colors",
              l === lang ? "bg-secondary text-foreground" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
};
