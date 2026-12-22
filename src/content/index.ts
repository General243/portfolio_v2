import type { Lang } from "@/i18n/routes";
import { en } from "./en";
import { fr } from "./fr";
import type { Content } from "./types";

export const content: Record<Lang, Content> = { fr, en };
