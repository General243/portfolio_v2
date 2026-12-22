import type { SectionId } from "@/content/types";

/** Section de l'accueil : titre à gauche, contenu à droite sur grand écran. */
export const Section = ({
  id,
  title,
  intro,
  children,
}: {
  id: SectionId;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) => (
  <section id={id} aria-labelledby={`${id}-titre`} className="scroll-mt-16 border-t">
    <div className="container grid gap-x-12 gap-y-8 py-16 md:py-20 lg:grid-cols-[17rem_minmax(0,1fr)]">
      <div>
        <h2 id={`${id}-titre`} className="section-title">
          {title}
        </h2>
        {intro && <p className="mt-4 max-w-prose text-muted-foreground">{intro}</p>}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  </section>
);
