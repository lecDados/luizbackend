import { useEffect, useRef } from "react";

const PATAS = 14;
const ALCANCE = 100;

/** Duas aranhas no fundo da tela que seguem o mouse (ou o dedo). */
export function Spiders() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // cores tiradas do próprio tema do site
    const tema = getComputedStyle(document.documentElement);
    const cor = (nome: string) => tema.getPropertyValue(nome).trim() || "orange";
    const cores = ["--flow-tertiary", "--flow-accent", "--project-yellow"].map(cor);

    let w = 0;
    let h = 0;
    let frame = 0;
    let pontos: { x: number; y: number }[] = [];
    const mouse = { x: 0, y: 0, ativo: false };

    const redimensionar = () => {
      const dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // pontos de apoio invisíveis para as patas
      pontos = Array.from({ length: Math.round((w * h) / 1800) }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
      }));
    };
    const mover = (e: PointerEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.ativo = true;
    };
    redimensionar();
    window.addEventListener("resize", redimensionar);
    window.addEventListener("pointermove", mover);
    window.addEventListener("pointerdown", mover);

    const aranhas = [0, Math.PI].map((fase) => ({
      x: w / 2 + Math.cos(fase) * w * 0.3,
      y: h / 2,
      fase,
    }));

    const animar = (ms: number) => {
      const t = ms / 1000;
      ctx.clearRect(0, 0, w, h); // transparente: o fundo do site continua visível

      for (const a of aranhas) {
        const tx = mouse.ativo
          ? mouse.x + Math.cos(t + a.fase) * 80
          : w / 2 + Math.cos(t * 0.5 + a.fase) * w * 0.3;
        const ty = mouse.ativo
          ? mouse.y + Math.sin(t * 1.3 + a.fase) * 80
          : h / 2 + Math.sin(t * 0.8 + a.fase) * h * 0.3;
        a.x += (tx - a.x) * 0.04;
        a.y += (ty - a.y) * 0.04;

        const degrade = ctx.createLinearGradient(
          a.x - ALCANCE,
          a.y - ALCANCE,
          a.x + ALCANCE,
          a.y + ALCANCE,
        );
        cores.forEach((c, i) => degrade.addColorStop(i / (cores.length - 1), c));
        ctx.strokeStyle = degrade;
        ctx.fillStyle = degrade;

        pontos
          .map((p) => ({ p, d: Math.hypot(p.x - a.x, p.y - a.y) }))
          .filter((o) => o.d < ALCANCE)
          .sort((m, n) => m.d - n.d)
          .slice(0, PATAS)
          .forEach(({ p, d }, i) => {
            const jx = (a.x + p.x) / 2 + Math.sin(t * 6 + i) * 8;
            const jy = (a.y + p.y) / 2 - 18 * (1 - d / ALCANCE);
            for (let f = -1; f <= 1; f++) {
              ctx.beginPath();
              ctx.moveTo(a.x + f * 3, a.y + f * 2);
              ctx.quadraticCurveTo(jx + f * 3, jy, p.x, p.y);
              ctx.stroke();
            }
          });

        ctx.beginPath();
        ctx.arc(a.x, a.y, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      frame = requestAnimationFrame(animar);
    };
    frame = requestAnimationFrame(animar);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", redimensionar);
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("pointerdown", mover);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
