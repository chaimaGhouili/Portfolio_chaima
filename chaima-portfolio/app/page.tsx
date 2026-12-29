import type { Metadata } from "next";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Experience } from "./components/Experience";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export const metadata: Metadata = {
  title: "Chaima Ghouili | Ingénieure en Systèmes Embarqués & IoT",
  description:
    "Portfolio professionnel de Chaima Ghouili : systèmes embarqués, IoT, intelligence artificielle embarquée, robotique et développement temps réel. Découvrez ses projets, expériences et compétences.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 page-enter">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
