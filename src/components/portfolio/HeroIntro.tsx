import { ArrowUpRight } from "lucide-react";

export function HeroIntro() {
  return (
    <section id="hero" className="intro-section border-b border-border">
      <div className="portfolio-container">
        <div className="max-w-3xl">
          <div className="min-w-0">
            <p className="section-eyebrow">Back-end &amp; Automação</p>
            <h1 className="mt-6 text-5xl font-bold leading-[1.08] tracking-[-0.05em] sm:text-6xl lg:text-7xl"><span className="gradient-text">Luiz Eduardo</span><span className="gradient-text mt-3 block text-3xl tracking-tight sm:text-4xl lg:text-5xl">Cardoso Pequeno</span></h1>
            <h2 className="mt-5 max-w-xl text-2xl font-semibold leading-snug tracking-tight sm:text-3xl">Sites, sistemas de automação e agentes de IA</h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              Construo produtos digitais de ponta a ponta: sites rápidos e acessíveis,
              fluxos de automação que eliminam trabalho repetitivo e agentes de IA
              integrados às suas APIs, bancos de dados e regras de negócio.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#projects" className="portfolio-button">Ver projetos <ArrowUpRight size={16} /></a>
              <a href="#contact" className="portfolio-button portfolio-button-outline">Falar comigo <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
        <div className="intro-bottom">
          <dl data-flow-origin className="grid flex-1 gap-5 sm:grid-cols-3">
            {[{ k: "APIs e back-end", v: "Node.js, Express, MongoDB, MySQL" }, { k: "Automação", v: "Integrações, rotinas e webhooks" }, { k: "Agentes de IA", v: "Assistentes conectados aos seus dados" }].map((item) => <div key={item.k} className="border-l border-primary/40 pl-4"><dt className="text-xs font-semibold">{item.k}</dt><dd className="mt-2 text-xs leading-5 text-muted-foreground">{item.v}</dd></div>)}
          </dl>
        </div>
      </div>
    </section>
  );
}
