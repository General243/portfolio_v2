import { cn } from "@/lib/utils";

export const TechList = ({ items, className }: { items: string[]; className?: string }) => (
  <ul className={cn("flex flex-wrap gap-2", className)}>
    {items.map((item) => (
      <li key={item} className="rounded bg-secondary px-2.5 py-1 text-sm text-secondary-foreground">
        {item}
      </li>
    ))}
  </ul>
);
