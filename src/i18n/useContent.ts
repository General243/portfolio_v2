import { useLocation } from "react-router-dom";
import { content } from "@/content";
import { langFromPath } from "./routes";

/** La langue vient de l'adresse : `/` en français, `/en` en anglais. */
export const useContent = () => {
  const { pathname } = useLocation();
  const lang = langFromPath(pathname);
  return { lang, t: content[lang] };
};
