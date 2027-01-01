import { useState } from "react";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import { swapFeaturedProject } from "./project-selection";
import { TelegramInvite } from "@/components/portfolio/TelegramInvite";
import apiAuthTelegramAsset from "@/assets/api-auth-telegram.png.asset.json";
import apiAuthSite1Asset from "@/assets/api-auth-site-1.png.asset.json";
import apiAuthSite2Asset from "@/assets/api-auth-site-2.png.asset.json";
import barbeariaAsset from "@/assets/gestao-barbearia.jpg.asset.json";
const apiAuthTelegram = apiAuthTelegramAsset.url;
const apiAuthSite1 = apiAuthSite1Asset.url;
const apiAuthSite2 = apiAuthSite2Asset.url;

type Project = {
  id: string;
  images: string[];
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent?: "blue" | "yellow";
  link?: string;
  sold?: boolean;
  service?: string;
  aiTools?: string[];
  telegram?: boolean;
  test?: boolean;
  testUrl?: string;
};

type Group = {
  category: string;
  online?: boolean;
  projects: Project[];
};

const groups: Group[] = [
  {
    category: "Projetos em produção",
    online: true,
    projects: [
      {
        id: "automacao-1",
        images: [apiAuthSite1, apiAuthTelegram, apiAuthSite2],
        title: "Sistema de automação",
        subtitle: "Serviço back-end",
        description:
          "Sistema que automatiza o envio constante de anúncios do Mercado Livre para o Telegram. Para isso foram usadas as APIs do Mercado Livre e do Telegram. Mais detalhes no GitHub.",
        tags: [
          "Node.js",
          "Express",
          "APIs",
          "API Mercado Livre",
          "API Telegram",
          "Oracle",
          "Linux",
        ],
        accent: "blue",
        telegram: true,
        link: "https://github.com/lecDados/automacao_anunciosMercadoLivre_telegram",
      },
    ],
  },
];

const barbearia: Project = {
  id: "automacao-2",
  images: [barbeariaAsset.url],
  title: "Gestão de barbearia",
  subtitle: "Full Stack",
  sold: true,
  description: "Sistema completo para barbearias, com agendamento online, gestão de clientes, serviços e profissionais.",
  service: "Desenvolvimento do sistema do início ao fim: interface, back-end, banco de dados e publicação.",
  tags: ["React", "TypeScript", "Tailwind CSS", "Node.js", "Supabase", "GitHub"],
  aiTools: ["Lovable", "Claude", "ChatGPT"],
  link: "https://github.com/lecDados/softw-barbearia001.git",
  test: true,
};

function ProjectImage({ images, title, contain = false }: { images: string[]; title: string; contain?: boolean }) {
  return (
    <a
      href={images[0]}
      target="_blank"
      rel="noopener noreferrer"
      title="Abrir imagem em tela cheia"
      className="block aspect-[4/3] min-h-0 min-w-0 overflow-hidden rounded-md bg-background p-2 md:aspect-[3/2] md:min-h-80"
    >
      <img
        src={images[0]}
        alt={`${title} — imagem 1`}
        loading="lazy"
        width={992}
        height={672}
        className={`h-full w-full ${contain ? "object-contain" : "object-cover"}`}
      />
    </a>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article aria-label={`Projeto em destaque ${project.id.slice(-1)}`} className={`project-card grid overflow-hidden rounded-xl border border-border bg-card shadow-card ${project.images.length ? "md:grid-cols-[3fr_2fr]" : ""}`}>
      {project.images.length > 0 && <ProjectImage images={project.images} title={project.title} contain={project.sold} />}

      <div className="flex min-w-0 flex-col justify-center gap-2 p-5 md:p-6">
        {project.sold && <span className="w-fit rounded-full bg-terminal-yellow px-3 py-1 text-xs font-bold tracking-wider text-background">VENDIDO</span>}
        <h4 className="text-xl font-semibold text-card-foreground">{project.title}</h4>
        <p className={`text-sm font-medium text-primary ${project.sold ? "w-fit rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1" : ""}`}>{project.subtitle}</p>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.description}</p>
        {project.service && <div className="mt-2 text-sm leading-6"><p className="font-semibold text-card-foreground">Serviço prestado</p><p className="mt-1 text-muted-foreground">{project.service}</p></div>}
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => <li key={tag} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{tag}</li>)}
        </ul>
        {project.aiTools && <div className="mt-2"><p className="text-xs font-semibold text-card-foreground">IA utilizada</p><ul className="mt-2 flex flex-wrap gap-2">{project.aiTools.map((tool) => <li key={tool} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-[11px] text-muted-foreground">{tool}</li>)}</ul></div>}
        {project.link && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="portfolio-button mt-4 w-fit"
          >
            <Github className="h-4 w-4" aria-hidden />
            Ver no GitHub
          </a>
        )}
        {project.telegram && <TelegramInvite />}
        {project.test && (project.testUrl ? (
          <a href={project.testUrl} target="_blank" rel="noopener noreferrer" className="portfolio-button portfolio-button-outline w-fit max-w-full">
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
            Testar sistema
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
          </a>
        ) : (
          <button type="button" disabled title="Aguardando o endereço do sistema de teste" className="portfolio-button portfolio-button-outline w-fit max-w-full cursor-not-allowed opacity-50">
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden />
            Testar sistema
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
          </button>
        ))}
      </div>
    </article>
  );
}

function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [order, setOrder] = useState(() => projects.map((project) => project.id));
  const featured = projects.find((project) => project.id === order[0]);
  if (!featured) return null;

  return (
    <div className="space-y-4">
      <div aria-live="polite" aria-atomic="true">
        <ProjectCard project={featured} />
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3" aria-label="Selecionar projeto em destaque">
        {order.slice(1).map((id) => {
          const project = projects.find((item) => item.id === id);
          if (!project) return null;
          return (
            <button
              key={project.id}
              type="button"
              aria-label={`Destacar projeto ${project.id.slice(-1)}: ${project.title}`}
              onClick={() => setOrder((current) => swapFeaturedProject(current, project.id))}
              className="project-card flex min-w-0 flex-col gap-2 rounded-xl border border-border bg-card p-4 text-left shadow-card focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <span className="flex items-center justify-between gap-3 text-xs font-medium text-primary">
                Projeto {project.id.slice(-1)}
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden />
              </span>
              {project.sold && <span className="w-fit rounded-full bg-terminal-yellow px-2.5 py-1 text-[10px] font-bold tracking-wider text-background">VENDIDO</span>}
              <span className="text-base font-semibold text-card-foreground">{project.title}</span>
              <span className="text-xs font-medium text-primary">{project.subtitle}</span>
              <span className="line-clamp-2 text-xs leading-5 text-muted-foreground">{project.description}</span>
              <span className="mt-1 flex flex-wrap gap-1.5">
                {project.tags.slice(0, 3).map((tag) => <span key={tag} className="rounded-md border border-border bg-secondary px-2 py-1 text-[10px] text-muted-foreground">{tag}</span>)}
              </span>
              <span className="mt-auto pt-2 text-xs font-medium text-primary">Ver projeto</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-6 py-20">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Projetos
        </h2>
        <div className="mt-3 h-1 w-12 rounded-full bg-primary" />
        <p className="mt-4 text-muted-foreground">
          Alguns dos projetos que desenvolvi.
        </p>

        <div className="mt-10 flex flex-col gap-10">
          {groups.map((group) => (
            <div key={group.category}>
              <div className="mb-3 flex items-center gap-3">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">
                  {group.category}
                </h3>
                <div className="h-px flex-1 bg-border" />
                {group.online && (
                  <span className="flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-status opacity-60" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-status" />
                    </span>
                    Online
                  </span>
                )}
              </div>
              <ProjectShowcase projects={group.projects.flatMap((project) => [
                project,
                barbearia,
                ...[3, 4].map((number) => ({ ...project, id: `automacao-${number}`, images: [] })),
              ])} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
