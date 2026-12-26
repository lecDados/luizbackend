import claudeLogo from "@/assets/claude-code-logo.png";
import figmaLogo from "@/assets/figma-logo.png";
import lovableLogo from "@/assets/lovable-logo.png";
import awsLogo from "@/assets/aws-logo.png";
import dockerLogo from "@/assets/docker.png.asset.json";
import githubLogo from "@/assets/github.jpg.asset.json";
import oracleLogo from "@/assets/oracle.jpg.asset.json";

export function ToolsCard() {
  return (
        <div className="relative flex w-full flex-col items-center rounded-xl border border-border bg-card p-4 shadow-card lg:translate-y-4">
          <h2 className="text-center text-lg font-semibold tracking-tight text-foreground">
            Ferramentas principais
          </h2>
          <p className="mt-2 text-center text-sm text-muted-foreground">
            Do design ao deploy, construindo soluções modernas e rápidas para
            qualquer tipo de negócio.
          </p>
          <div className="relative mt-4 h-72 w-72 shrink-0 scale-[0.8] -my-4">
            {/* AWS - top behind */}
            <div className="absolute left-1/2 top-1/2 z-10 h-24 w-24 -translate-x-1/2 -translate-y-1/2 -mt-[81px] overflow-hidden rounded-full border-2 border-border bg-card shadow-card">
              <img src={awsLogo} alt="AWS" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* Figma - left behind */}
            <div className="absolute left-1/2 top-1/2 z-20 h-24 w-24 -translate-x-1/2 -translate-y-1/2 -ml-[81px] overflow-hidden rounded-full border-2 border-border bg-card shadow-card">
              <img src={figmaLogo} alt="Figma" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* Lovable - right behind */}
            <div className="absolute left-1/2 top-1/2 z-20 h-24 w-24 -translate-x-1/2 -translate-y-1/2 ml-[81px] overflow-hidden rounded-full border-2 border-border bg-card shadow-card">
              <img src={lovableLogo} alt="Lovable" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* Claude Code - center front */}
            <div className="absolute left-1/2 top-1/2 z-30 h-24 w-24 -translate-x-1/2 -translate-y-1/2 mt-[81px] overflow-hidden rounded-full border-2 border-border bg-card shadow-card">
              <img src={claudeLogo} alt="Claude Code" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* Docker - pequeno, topo esquerda */}
            <div className="absolute left-1/2 top-1/2 z-[25] h-12 w-12 -translate-x-1/2 -translate-y-1/2 -mt-[120px] -ml-[70px] overflow-hidden rounded-[100%] border-2 border-border bg-card shadow-card">
              <img src={dockerLogo.url} alt="Docker" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* GitHub - médio, baixo direita */}
            <div className="absolute left-1/2 top-1/2 z-40 h-14 w-14 -translate-x-1/2 -translate-y-1/2 mt-[60px] ml-[110px] overflow-hidden rounded-[100%] border-2 border-border bg-card shadow-card">
              <img src={githubLogo.url} alt="GitHub" loading="lazy" className="h-full w-full object-cover" />
            </div>
            {/* Oracle - bem pequeno, sobreposto à direita */}
            <div className="absolute left-1/2 top-1/2 z-40 h-10 w-10 -translate-x-1/2 -translate-y-1/2 -mt-[30px] ml-[120px] overflow-hidden rounded-[100%] border-2 border-border bg-card shadow-card">
              <img src={oracleLogo.url} alt="Oracle" loading="lazy" className="h-full w-full object-cover" />
            </div>
          </div>
        </div>
  );
}
