import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { site } from "@/config/site";
import { useContent } from "@/i18n/useContent";
import { applyHead } from "@/seo/head";
import { getSeo } from "@/seo/seo";
import { SiteHeader } from "./SiteHeader";

/** Défilement et focus après une navigation dans l'application. */
const useNavigationEffects = () => {
  const { pathname, hash, key, state } = useLocation();
  const previousPath = useRef<string | null>(null);

  useEffect(() => {
    applyHead(getSeo(pathname));
  }, [pathname]);

  useEffect(() => {
    const firstRender = previousPath.current === null;
    const pathChanged = !firstRender && previousPath.current !== pathname;
    previousPath.current = pathname;

    if (state?.keepScroll) return;
    if (hash) {
      document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView();
    } else if (!firstRender) {
      window.scrollTo(0, 0);
      if (pathChanged) document.getElementById("contenu")?.focus({ preventScroll: true });
    }
  }, [pathname, hash, key, state]);
};

export const SiteLayout = () => {
  const { t } = useContent();
  useNavigationEffects();

  return (
    <>
      <a
        href="#contenu"
        className="sr-only z-50 rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        {t.ui.skipToContent}
      </a>
      <SiteHeader />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Outlet />
      </main>
      <footer className="border-t">
        <div className="container flex flex-wrap justify-between gap-x-8 gap-y-2 py-8 text-sm text-muted-foreground">
          <p suppressHydrationWarning>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>{site.jobTitle}</p>
        </div>
      </footer>
    </>
  );
};
