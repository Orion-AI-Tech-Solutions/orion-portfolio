import React, { useEffect, useRef } from "react";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
}

interface ConstellationBackgroundProps {
  particleColor?: string;
  lineColor?: string;
  particleCount?: number;
  connectionDistance?: number;
  speed?: number;
}

export function ConstellationBackground({
  particleColor,
  lineColor,
  particleCount = 60,
  connectionDistance = 150,
  speed = 0.5,
}: ConstellationBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        width = parent.clientWidth;
        height = parent.clientHeight;
        canvas.width = width;
        canvas.height = height;
        initParticles();
      }
    };

    const initParticles = () => {
      particles = [];
      const count = Math.floor((width * height) / 15000); // Responsive particle count
      const actualCount = Math.min(Math.max(count, 30), particleCount);

      for (let i = 0; i < actualCount; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * speed,
          vy: (Math.random() - 0.5) * speed,
          size: Math.random() * 1.5 + 0.5,
        });
      }
    };

    const getColors = () => {
      const isDark = document.documentElement.classList.contains("dark");
      const defaultParticle = isDark 
        ? "rgba(197, 255, 0, 0.3)" 
        : "rgba(0, 0, 0, 0.1)";
      const defaultLine = isDark 
        ? "rgba(197, 255, 0, 0.1)" 
        : "rgba(0, 0, 0, 0.05)";
      
      return {
        p: particleColor || defaultParticle,
        l: lineColor || defaultLine,
      };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const { p, l } = getColors();

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.size, 0, Math.PI * 2);
        ctx.fillStyle = p;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = 1 - distance / connectionDistance;
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            // Use a regex/string manipulation to apply opacity if it's rgba or similar
            // For simplicity, we just use the provided l and set globalAlpha
            ctx.strokeStyle = l;
            ctx.lineWidth = 0.5;
            ctx.globalAlpha = opacity;
            ctx.stroke();
            ctx.globalAlpha = 1;
          }
        }
      }

      animationFrameId = requestAnimationFrame(draw);
    };

    window.addEventListener("resize", resize);
    resize();
    draw();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [particleColor, lineColor, particleCount, connectionDistance, speed]);

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
