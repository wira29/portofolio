import Section from "@/components/shared/Section";
import Hero from "@/sections/Hero/Hero";
import About from "@/sections/About/About";
import Skills from "@/sections/Skills/Skills";
import Experience from "@/sections/Experience/Experience";
import Projects from "@/sections/Projects/Projects";
import Certifications from "@/sections/Certifications/Certifications";
import Contact from "@/sections/Contact/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-text-primary">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Certifications />
      <Contact />
    </main>
  );
}
