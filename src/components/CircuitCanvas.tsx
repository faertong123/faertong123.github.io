import { useEffect, useRef } from "react";

interface TracePulse {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  color: "copper" | "cyan";
  life: number;
  maxLife: number;
}

export default function CircuitCanvas({ theme }: { theme: "dark" | "light" }) {
  const ref = useRef<HTMLCanvasElement | null>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const grid = 64;
    let raf = 0;
    let width = 0;
    let height = 0;
    const pulses: TracePulse[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const spawn = (): TracePulse => {
      const horizontal = Math.random() > 0.4;
      const gx = Math.floor(Math.random() * Math.max(2, Math.floor(width / grid))) * grid;
      const gy = Math.floor(Math.random() * Math.max(2, Math.floor(height / grid))) * grid;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const speed = 55 + Math.random() * 75;
      return {
        x: horizontal ? gx : gx,
        y: horizontal ? gy : gy,
        vx: horizontal ? speed * dir : 0,
        vy: horizontal ? 0 : speed * dir,
        len: 46 + Math.random() * 68,
        color: Math.random() > 0.35 ? "copper" : "cyan",
        life: 0,
        maxLife: 2.2 + Math.random() * 2.4,
      };
    };

    resize();
    for (let i = 0; i < 16; i++) {
      const p = spawn();
      p.life = Math.random() * p.maxLife;
      pulses.push(p);
    }
    window.addEventListener("resize", resize);

    let last = performance.now();
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const isDark = themeRef.current === "dark";

      ctx.clearRect(0, 0, width, height);

      // Subtle silicon die grid
      ctx.strokeStyle = isDark ? "rgba(255, 224, 194, 0.032)" : "rgba(45, 32, 18, 0.04)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += grid) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += grid) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      // Tiny via pads at grid intersections
      ctx.fillStyle = isDark ? "rgba(249, 115, 22, 0.08)" : "rgba(234, 88, 12, 0.09)";
      for (let x = 0; x <= width; x += grid * 2) {
        for (let y = 0; y <= height; y += grid * 2) {
          ctx.fillRect(x - 1.5, y - 1.5, 3, 3);
        }
      }

      if (!reduced) {
        for (let i = 0; i < pulses.length; i++) {
          const p = pulses[i];
          p.life += dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;

          if (p.life >= p.maxLife || p.x < -120 || p.x > width + 120 || p.y < -120 || p.y > height + 120) {
            pulses[i] = spawn();
            continue;
          }

          const progress = p.life / p.maxLife;
          const alpha = Math.sin(progress * Math.PI) * (isDark ? 0.55 : 0.35);
          const mag = Math.hypot(p.vx, p.vy) || 1;
          const tx = p.x - (p.vx / mag) * p.len;
          const ty = p.y - (p.vy / mag) * p.len;

          const grad = ctx.createLinearGradient(tx, ty, p.x, p.y);
          const rgb = p.color === "copper" ? "249, 115, 22" : "56, 189, 248";
          grad.addColorStop(0, `rgba(${rgb}, 0)`);
          grad.addColorStop(1, `rgba(${rgb}, ${alpha.toFixed(3)})`);

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, alpha * 1.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        raf = requestAnimationFrame(draw);
      }
    };

    draw(performance.now());
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="circuit-backdrop" aria-hidden="true" />;
}
