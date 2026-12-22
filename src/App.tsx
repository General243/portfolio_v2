import { Route, Routes } from "react-router-dom";
import { SiteLayout } from "@/components/site/SiteLayout";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Project from "./pages/Project";

const App = () => (
  <Routes>
    <Route element={<SiteLayout />}>
      <Route path="/" element={<Index />} />
      <Route path="/projets/:slug" element={<Project />} />
      <Route path="/en" element={<Index />} />
      <Route path="/en/projects/:slug" element={<Project />} />
      <Route path="*" element={<NotFound />} />
    </Route>
  </Routes>
);

export default App;
