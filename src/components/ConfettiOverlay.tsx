import React, { useEffect, useRef } from 'react';

interface ConfettiOverlayProps {
  burstKey: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  color: string;
  isCoin: boolean;
  rot: number;
  vRot: number;
  life: number;
}

export const ConfettiOverlay: React.FC<ConfettiOverlayProps> = ({ burstKey }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (burstKey <= 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#F9E076', '#D4AF37', '#FFF3B8', '#E5ECF5', '#B9C7D8', '#D93848'];
    const particles: Particle[] = Array.from({ length: 95 }).map((_, i) => ({
      x: canvas.width * (0.15 + Math.random() * 0.7),
      y: -20 - Math.random() * 140,
      vx: (Math.random() - 0.5) * 5.5,
      vy: 3.2 + Math.random() * 4.5,
      w: 7 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      color: colors[i % colors.length],
      isCoin: i % 5 === 0,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.16,
      life: 1,
    }));

    let rafId = 0;
    const tick = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;

      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.rot += p.vRot;
        if (p.y > canvas.height * 0.75) {
          p.life -= 0.025;
        }
        if (p.life <= 0 || p.y > canvas.height + 40) continue;
        alive++;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        if (p.isCoin) {
          ctx.beginPath();
          ctx.arc(0, 0, 7, 0, Math.PI * 2);
          ctx.fillStyle = '#EBF1F8';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = '#FFFFFF';
          ctx.stroke();
        } else {
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        }
        ctx.restore();
      }

      if (alive > 0) {
        rafId = requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [burstKey]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
};
