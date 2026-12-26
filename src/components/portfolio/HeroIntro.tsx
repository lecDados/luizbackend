import { ArrowUpRight, Braces, Database, GitBranch, Server, Workflow } from "lucide-react";
import profilePhoto from "@/assets/perfil.png.asset.json";
import macbookMockup from "@/assets/macbook-google-site.png";
import phoneMockup from "@/assets/smartphone-google-site.png";

const technologies = [
  { label: "Node.js", icon: Server },
  { label: "JavaScript", icon: Braces },
  { label: "Express", icon: Workflow },
  { label: "MySQL", icon: Database },
  { label: "Git", icon: GitBranch },
];

export function HeroIntro() {
  return (
    <section id="hero" className="intro-section border-b border-border">
      <div className="portfolio-container">
        <div className="intro-grid">
          <div className="min-w-0">
            <p className="section-eyebrow">Backend &amp; Automação</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl">Luiz <span className="gradient-text">Eduardo</span></h1>
            <h2 className="mt-5 max-w-xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">Web sites, sistemas de automação e Agentes-AI</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Construo produtos digitais de ponta a ponta: sites rápidos e acessíveis,
              fluxos de automação que eliminam trabalho repetitivo e agentes de IA
              integrados às suas APIs, bancos de dados e regras de negócio.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="portfolio-button">Ver projetos <ArrowUpRight size={16} /></a>
              <a href="#contact" className="portfolio-button portfolio-button-outline">Falar comigo <ArrowUpRight size={16} /></a>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-5" aria-label="Tecnologias">
              {technologies.map(({ label, icon: Icon }) => <div key={label} className="flex flex-col items-center gap-2 text-muted-foreground"><Icon className="h-7 w-7 text-primary" strokeWidth={1.5} /><span className="font-mono text-[10px]">{label}</span></div>)}
            </div>
          </div>
          <div className="profile-stage">
            <div className="profile-circle" aria-hidden="true" />
            <img src={profilePhoto.url} alt="Foto de perfil de Luiz Eduardo" width={520} height={600} fetchPriority="high" className="hero-profile" />
            <div className="hero-code-card">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3 text-[10px] text-muted-foreground"><span>&lt;/&gt; Backend Developer</span><span className="h-1.5 w-1.5 rounded-full bg-primary" /></div>
              <pre className="text-[11px] leading-6"><span className="text-primary">const</span>{" developer = {\n  name: "}<span className="text-code-string">'Luiz Eduardo'</span>{",\n  stack: ["}<span className="text-code-string">'Node.js'</span>{",\n          "}<span className="text-code-string">'Express'</span>{"],\n  focus: "}<span className="text-code-string">'Automação'</span>{"\n};"}</pre>
            </div>
          </div>
        </div>
        <div className="intro-bottom">
          <dl className="grid flex-1 gap-5 sm:grid-cols-3">
            {[{ k: "APIs & Backend", v: "Node.js, Express, MongoDB, MySQL" }, { k: "Automação", v: "Integrações, rotinas e webhooks" }, { k: "Agentes-AI", v: "Assistentes conectados aos seus dados" }].map((item) => <div key={item.k} className="border-l border-primary/40 pl-4"><dt className="text-xs font-semibold">{item.k}</dt><dd className="mt-2 text-xs leading-5 text-muted-foreground">{item.v}</dd></div>)}
          </dl>
          <div data-flow-origin className="relative h-24 w-40 shrink-0">
            <img src={macbookMockup} alt="Notebook mostrando o desenho de um site com a logo do Google na tela" width={1200} height={800} className="h-full w-full object-contain" />
            <img src={phoneMockup} alt="Smartphone mostrando o mesmo site com a logo do Google" width={768} height={1536} className="absolute -right-1 bottom-0 h-20 w-auto object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
}
