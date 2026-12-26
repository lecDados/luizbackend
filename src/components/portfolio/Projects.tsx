import { useState } from "react";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TelegramInvite } from "@/components/portfolio/TelegramInvite";
import apiAuthTelegramAsset from "@/assets/api-auth-telegram.png.asset.json";
import apiAuthSite1Asset from "@/assets/api-auth-site-1.png.asset.json";
import apiAuthSite2Asset from "@/assets/api-auth-site-2.png.asset.json";
const apiAuthTelegram = apiAuthTelegramAsset.url;
const apiAuthSite1 = apiAuthSite1Asset.url;
const apiAuthSite2 = apiAuthSite2Asset.url;

type Project = {
  images: string[];
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent?: "blue" | "yellow";
  link?: string;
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
        link: "https://github.com/lecDados/automacao_anunciosMercadoLivre_telegram",
      },
    ],
  },
];

function CardCarousel({
  images,
  title,
}: {
  images: string[];
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const remaining = images.map((src, i) => ({ src, i })).filter((image) => image.i !== index);

  return (
    <div className="grid aspect-[4/3] min-w-0 grid-cols-[2fr_1fr] grid-rows-2 gap-2 bg-background p-2 md:aspect-[3/2] md:min-h-80">
      <a href={images[index]} target="_blank" rel="noopener noreferrer" title="Abrir imagem em tela cheia" className="row-span-2 block min-h-0 min-w-0 overflow-hidden rounded-md">
        <img src={images[index]} alt={`${title} — imagem ${index + 1}`} loading="lazy" width={992} height={672} className="h-full w-full object-cover" />
      </a>
      {remaining.map(({ src, i }) => (
        <Button key={src} variant="ghost" onClick={() => setIndex(i)} aria-label={`Ampliar imagem ${i + 1} de ${title}`} className="h-full min-h-0 min-w-0 overflow-hidden rounded-md p-0 focus-visible:ring-inset">
          <img src={src} alt={`${title} — imagem ${i + 1}`} loading="lazy" width={992} height={672} className="h-full w-full object-cover" />
        </Button>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card grid overflow-hidden rounded-xl border border-border bg-card shadow-card md:grid-cols-[3fr_2fr]">
      <CardCarousel
        images={project.images}
        title={project.title}
      />

      <div className="flex min-w-0 flex-col justify-center gap-2 p-5 md:p-6">
        <h4 className="text-xl font-semibold text-card-foreground">{project.title}</h4>
        <p className="text-sm font-medium text-primary">{project.subtitle}</p>
        <p className="mt-2 text-sm leading-7 text-muted-foreground">{project.description}</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.tags.map((tag) => <li key={tag} className="rounded-md border border-border bg-secondary px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{tag}</li>)}
        </ul>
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
        <TelegramInvite />
      </div>
    </article>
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
              {group.projects.map((project) => (
                <ProjectCard key={project.title} project={project} />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
