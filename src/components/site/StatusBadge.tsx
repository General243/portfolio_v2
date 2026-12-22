import { Badge } from "@/components/ui/badge";
import type { ProjectStatus } from "@/content/projects";
import { useContent } from "@/i18n/useContent";
import { cn } from "@/lib/utils";

const styles: Record<ProjectStatus | "unknown", string> = {
  done: "border-primary/50 text-primary",
  "in-progress": "border-warning/50 text-warning",
  experimental: "border-accent/50 text-accent",
  unknown: "border-dashed text-muted-foreground",
};

export const StatusBadge = ({ status }: { status: ProjectStatus | null }) => {
  const { t } = useContent();
  const key = status ?? "unknown";
  return (
    <Badge variant="outline" className={cn("whitespace-nowrap font-medium", styles[key])}>
      {t.status[key]}
    </Badge>
  );
};
