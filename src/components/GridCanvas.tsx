import { useEffect, useRef } from "react";

export function GridCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let frame = 0;
    let raf = 0;
    const dots: { x: number; y: number; phase: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      dots.length = 0;
      const step = 48;
      for (let x = step; x < window.innerWidth; x += step) {
        for (let y = step; y < window.innerHeight; y += step) {
          dots.push({ x, y, phase: Math.random() * Math.PI * 2 });
        }
      }
    };

    const draw = () => {
      frame++;
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const pulse = (frame * 0.008) % (Math.PI * 2);

      for (const d of dots) {
        const glow = 0.35 + 0.35 * Math.sin(pulse + d.phase);
        const alpha = 0.08 + glow * 0.12;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.2 + glow * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 64, 0, ${alpha})`;
        ctx.fill();
      }

      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const step = 48;
      for (let x = 0; x <= w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * 0.5;
      const cy = h * 0.42;
      const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.min(w, h) * 0.55);
      grad.addColorStop(0, "rgba(255, 64, 0, 0.14)");
      grad.addColorStop(0.4, "rgba(255, 64, 0, 0.04)");
      grad.addColorStop(1, "transparent");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      raf = requestAnimationFrame(draw);
    };

    resize();
    window.addEventListener("resize", resize);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="grid-canvas" aria-hidden />;
}
