import { Braces, Cloud, Code2, Database, Github, Server, ShieldCheck, Sparkles, Terminal, Trophy } from "lucide-react";
import lovableLogo from "@/assets/lovable-logo.jpg.asset.json";
import ciscoLogo from "@/assets/cisco-logo.png.asset.json";
import fiapLogo from "@/assets/fiap-logo.png.asset.json";
import awsCertLogo from "@/assets/aws-cert-logo.png.asset.json";
import claudeCodeLogo from "@/assets/claude-code-logo.png.asset.json";

const backendSkills = [
  "Node.js",
  "Express",
  "APIs REST",
  "Autenticação JWT",
  "Validação com Zod",
  "Docker",
  "MongoDB",
  "MySQL",
  "PostgreSQL",
  "AWS",
  "Oracle",
  "Linux",
  "Redis",
  "TypeScript",
  "Jest",
];

const frontendSkills = ["HTML 5", "CSS 3", "JavaScript", "React"];


const aiTools = [
  "Experiência com ferramentas de IA para acelerar o desenvolvimento de software",
  "Engenharia de prompts",
  "Lovable",
  "Integração de back-end com Supabase",
  "Fluxos de autenticação",
  "Integrações de pagamento com extensões e APIs",
  "Automação de fluxos de trabalho",
];

const claudeCodeTools = [
  "Assistência de IA para desenvolvimento de software",
  "Apoio à programação pelo terminal",
  "Leitura e compreensão de código",
  "Apoio à revisão e refatoração de código",
  "Auxílio na identificação e correção de erros",
  "Apoio à criação de testes e documentação",
];

function SkillIcon({ skill }: { skill: string }) {
  const Icon = /SQL|Mongo|Redis/.test(skill) ? Database : /JWT|Zod|Jest/.test(skill) ? ShieldCheck : /AWS|Oracle/.test(skill) ? Cloud : /Linux|Docker/.test(skill) ? Terminal : /Node|Express|API/.test(skill) ? Server : /React|HTML|CSS/.test(skill) ? Code2 : Braces;
  return <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.5} aria-hidden />;
}

export function Skills() {
  return (
    <section id="skills" className="px-6 py-20">
      <div className="mx-auto max-w-[1200px]">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Habilidades
        </h2>
        <div className="mt-3 h-1 w-12 rounded-full bg-primary" />
        <p className="mt-4 text-muted-foreground">
          Tecnologias e ferramentas com as quais trabalho.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="w-full rounded-xl border border-border bg-card p-6 shadow-card md:col-span-2">
            <h3 className="text-lg font-semibold text-card-foreground">
              Habilidades
            </h3>
            <div className="mt-4 grid gap-6">
              <div>
                <h4 className="text-sm font-semibold text-card-foreground">
                  Back-end
                </h4>
                <ul className="mt-3 grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                  {backendSkills.map((skill) => (
                    <li key={skill} className="skill-tile"><SkillIcon skill={skill} /><span>{skill}</span></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-card-foreground">
                  Front-end
                </h4>
                <ul className="mt-3 grid grid-cols-3 gap-2 text-sm text-muted-foreground">
                  {frontendSkills.map((skill) => (
                    <li key={skill} className="skill-tile"><SkillIcon skill={skill} /><span>{skill}</span></li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 grid gap-3 md:grid-cols-3">
              <div
                className="rounded-lg border border-border px-4 py-3 shadow-card"
                style={{ backgroundImage: "var(--gradient-subtle)" }}
              >
                <h3 className="text-sm font-semibold text-foreground">
                  Git — Versionamento
                </h3>
                <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <li>Git</li>
                  <li>GitHub</li>
                  <li>GitFlow</li>
                </ul>
              </div>

              <div
                className="rounded-lg border border-border px-4 py-3 shadow-card"
                style={{ backgroundImage: "var(--gradient-subtle)" }}
              >
                <h3 className="text-sm font-semibold text-foreground">
                  VMs e nuvem
                </h3>
                <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <li>AWS</li>
                  <li>Oracle Cloud</li>
                  <li>Linux</li>
                </ul>
              </div>

              <div
                className="rounded-lg border border-border px-4 py-3 shadow-card"
                style={{ backgroundImage: "var(--gradient-subtle)" }}
              >
                <h3 className="text-sm font-semibold text-foreground">
                  Distribuições Linux mais usadas em VMs
                </h3>
                <ul className="mt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  <li>Ubuntu</li>
                  <li>Debian</li>
                  <li>CentOS</li>
                </ul>
              </div>
            </div>

            <h3 className="mt-5 text-sm font-semibold text-card-foreground">
              Certificados
            </h3>
            <ul className="mt-2 flex flex-wrap gap-3">
              {[
                { name: "Cisco - Python 1", img: ciscoLogo.url },
                { name: "Cisco - Python 2", img: ciscoLogo.url },
                { name: "FIAP - IA", img: fiapLogo.url },
                { name: "AWS - awsCode", img: awsCertLogo.url },
              ].map((badge) => (
                  <li key={badge.name} className="flex w-16 flex-col items-center gap-1">
                    <span
                      className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-full border border-border bg-secondary shadow-card"
                      title={badge.name}
                    >
                      {badge.img ? (
                        <img src={badge.img} alt={`Logo de ${badge.name}`} className="h-full w-full object-cover" loading="lazy" />
                      ) : (
                        <Trophy className="h-5 w-5 text-primary" aria-hidden />
                      )}
                    </span>
                    <span className="text-center text-[10px] font-medium leading-tight text-muted-foreground">
                      {badge.name}
                    </span>
                  </li>
              ))}
            </ul>

            <a
              href="https://github.com/lecDados"
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-button mt-6 w-fit"
            >
              <Github className="h-4 w-4" aria-hidden />
              Ir ao GitHub
            </a>
          </div>


          <div className="rounded-xl border border-border bg-card p-6 shadow-card md:col-span-2">
            <img
              src={lovableLogo.url}
              alt="Lovable"
              className="mb-3 h-10 w-10 rounded-lg object-cover"
            />
            <h3 className="text-lg font-semibold text-card-foreground">
              Ferramentas de inteligência artificial
            </h3>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
              {aiTools.map((tool) => (
                <li key={tool} className="flex items-start gap-2 leading-6"><Sparkles size={15} className="mt-1 shrink-0 text-primary" />{tool}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-border bg-card p-6 shadow-card md:col-span-2">
            <img
              src={claudeCodeLogo.url}
              alt="Claude Code"
              width={40}
              height={40}
              loading="lazy"
              className="mb-3 h-10 w-10 rounded-lg object-cover"
            />
            <h3 className="text-lg font-semibold text-card-foreground">
              Claude Code
            </h3>
            <ul className="mt-4 grid gap-3 text-sm text-muted-foreground md:grid-cols-3">
              {claudeCodeTools.map((tool) => (
                <li key={tool} className="flex items-start gap-2 leading-6"><Code2 size={15} className="mt-1 shrink-0 text-primary" aria-hidden />{tool}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
