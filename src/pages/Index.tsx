import { Certifications } from "@/components/sections/Certifications";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Learning } from "@/components/sections/Learning";
import { Profile } from "@/components/sections/Profile";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";

const Index = () => (
  <>
    <Hero />
    <Profile />
    <Experience />
    <Projects />
    <Skills />
    <Certifications />
    <Learning />
    <Contact />
  </>
);

export default Index;
