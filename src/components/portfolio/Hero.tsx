import profilePhoto from "@/assets/perfil.png.asset.json";
import univespLogo from "@/assets/univesp-logo.jpg.asset.json";

export function Hero() {
  return (
    <section id="about" className="pb-20 pt-16 md:pb-28 md:pt-20">
      <div className="portfolio-container mb-8"><p className="section-eyebrow">Sobre mim</p><h2 className="mt-3 text-3xl font-semibold tracking-tight">Luiz Eduardo</h2></div>
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-10 px-6 lg:flex-row lg:items-center lg:justify-center">
        <div className="w-full max-w-none overflow-hidden rounded-xl border border-border bg-card shadow-card">
          {/* Perfil + Formação */}
          <div className="flex flex-wrap items-center gap-4 border-b border-border bg-secondary px-5 py-4">
            <img
              src={profilePhoto.url}
              alt="Foto de perfil de Luiz Eduardo"
              loading="lazy"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full border border-border object-cover"
            />
            <div className="min-w-0">
              <p className="truncate font-semibold tracking-tight">Luiz Eduardo</p>
              <p className="text-sm font-medium text-primary">Desenvolvedor back-end</p>
            </div>
            <div className="min-w-[160px] flex-1">
              <p className="flex items-center gap-2 text-xs font-medium leading-snug">
                <img
                  src={univespLogo.url}
                  alt="Logo da UNIVESP"
                  loading="lazy"
                  width={20}
                  height={20}
                  className="h-5 w-5 shrink-0 rounded object-cover"
                />
                Tecnologia da Informação — UNIVESP | 2024–2028
              </p>
              <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
                Graduação em andamento — aproximadamente 50% concluído.
              </p>
              <div
                className="mt-1.5 h-1 w-full max-w-40 overflow-hidden rounded-full bg-secondary"
                role="progressbar"
                aria-valuenow={50}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div className="h-full w-1/2 rounded-full bg-primary" />
              </div>
            </div>
          </div>

          <div className="overflow-hidden">
            <div className="flex items-center gap-3 border-b border-border bg-secondary px-4 py-3">
              <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-terminal-red" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-terminal-yellow" aria-hidden />
              <span className="h-3 w-3 rounded-full bg-status" aria-hidden />
            </div>
            <span className="truncate font-mono text-xs text-muted-foreground">
              luiz@portfolio: ~
            </span>
            </div>

          <div className="p-5 font-mono text-sm md:p-6">
            <p className="text-muted-foreground">
              <span className="text-code-string">luiz@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-primary">~</span>$ cat sobre-mim.txt
            </p>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Gosto de resolver problemas reais por meio do desenvolvimento back-end.
              Meu foco é escrever código organizado, de fácil manutenção e escalável,
              enquanto aprimoro continuamente minhas habilidades técnicas.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Trabalho com sistemas de autenticação, APIs REST, bancos de dados, Docker,
              desenvolvimento assistido por IA, integrações com Supabase, fluxos de
              pagamento e arquiteturas modernas de back-end.
            </p>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Valorizo código limpo, aprendizado contínuo e a criação de software
              confiável.
            </p>

            <p className="mt-6 text-muted-foreground">
              <span className="text-code-string">luiz@portfolio</span>
              <span className="text-muted-foreground">:</span>
              <span className="text-primary">~</span>${" "}
              <span className="inline-block h-4 w-2 translate-y-0.5 bg-primary" aria-hidden />
            </p>
          </div>
          </div>
        </div>


      </div>

    </section>
  );
}
