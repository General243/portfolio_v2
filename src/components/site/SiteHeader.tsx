import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { homePath, sectionPath } from "@/i18n/routes";
import { useContent } from "@/i18n/useContent";
import { cn } from "@/lib/utils";
import { LanguageSwitch } from "./LanguageSwitch";
import { LogoMark } from "./Logo";

/** Section actuellement à l'écran, pour la repérer dans la navigation. */
const useActiveSection = (ids: string[]) => {
  const { pathname } = useLocation();
  const [active, setActive] = useState<string | null>(null);
  const key = ids.join();

  useEffect(() => {
    setActive(null);
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
          else setActive((current) => (current === entry.target.id ? null : current));
        }),
      { rootMargin: "-30% 0px -65% 0px" },
    );
    key.split(",").forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [key, pathname]);

  return active;
};

export const SiteHeader = () => {
  const { lang, t } = useContent();
  const links = Object.entries(t.nav);
  const active = useActiveSection(links.map(([id]) => id));

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <div className="container flex h-16 items-center gap-4">
        <Link to={homePath(lang)} aria-label={t.ui.homeLink} className="mr-auto flex items-center gap-3 font-semibold">
          <LogoMark className="h-8 w-8" />
          <span>Bitulu Beni</span>
        </Link>

        <nav aria-label={t.ui.mainNav} className="hidden lg:block">
          <ul className="flex">
            {links.map(([id, label]) => (
              <li key={id}>
                <Link
                  to={sectionPath(lang, id)}
                  aria-current={active === id ? "location" : undefined}
                  className={cn(
                    "flex h-16 items-center border-b-2 border-transparent px-3 text-sm transition-colors hover:text-foreground",
                    active === id ? "border-primary text-foreground" : "text-muted-foreground",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <LanguageSwitch />

        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="icon" className="lg:hidden" aria-label={t.ui.openMenu}>
              <Menu aria-hidden="true" />
            </Button>
          </SheetTrigger>
          <SheetContent closeLabel={t.ui.closeMenu} onCloseAutoFocus={(event) => event.preventDefault()}>
            <SheetTitle>{t.ui.menuTitle}</SheetTitle>
            <SheetDescription className="sr-only">{t.ui.menuDescription}</SheetDescription>
            <nav aria-label={t.ui.mainNav} className="mt-6">
              <ul>
                {links.map(([id, label]) => (
                  <li key={id} className="border-b">
                    <SheetClose asChild>
                      <Link to={sectionPath(lang, id)} className="flex h-14 items-center text-lg hover:text-primary">
                        {label}
                      </Link>
                    </SheetClose>
                  </li>
                ))}
              </ul>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
};
