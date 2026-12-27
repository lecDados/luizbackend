import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { HeroIntro } from "@/components/portfolio/HeroIntro";
import { Spiders } from "@/components/portfolio/Spiders";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { CodeBackground } from "@/components/portfolio/CodeBackground";
import { FlowLines } from "@/components/portfolio/FlowLines";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { title: "Luiz Eduardo Cardoso Pequeno | Desenvolvedor back-end" },
      {
        name: "description",
        content:
          "Portfólio de Luiz Eduardo Cardoso Pequeno, desenvolvedor back-end com foco em APIs escaláveis, sistemas de autenticação, bancos de dados e arquitetura de software limpa.",
      },
      {
        property: "og:title",
        content: "Luiz Eduardo Cardoso Pequeno | Desenvolvedor back-end",
      },
      {
        property: "og:description",
        content:
          "Desenvolvedor back-end com foco em APIs escaláveis, sistemas de autenticação, bancos de dados e arquitetura de software limpa.",
      },
    ],
  }),
  component: Portfolio,
});

function Portfolio() {
  return (
    <div className="portfolio-page relative isolate min-h-screen bg-background text-foreground">
      <Nav />
      <CodeBackground />
      <FlowLines />
      <Spiders />
      <main className="relative z-10">
        <HeroIntro />
        <Projects />
        <Skills />
        <Hero />
        <Contact />

      </main>
      <Footer />
    </div>
  );
}
