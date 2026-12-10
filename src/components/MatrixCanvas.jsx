import { useEffect, useRef } from 'react';

const MATRIX_CHARS = '01NAV31<>/{}[]$#*+=ABCDEFGHIJKLMNOPQRSTUVWXYZ';

export default function MatrixCanvas({ intense = false, isDark = false }) {
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    let animationId = null;
    let width = 0;
    let height = 0;
    const fontSize = intense ? 15 : 13;
    let columns = 0;
    let drops = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.parentElement ? canvas.parentElement.clientWidth : window.innerWidth;
      height = canvas.parentElement ? canvas.parentElement.clientHeight : window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      columns = Math.ceil(width / (intense ? 18 : 28));
      drops = Array.from({ length: columns }, () => Math.random() * -40);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current = {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    };

    const handleMouseLeave = () => {
      mouseRef.current = { x: -1000, y: -1000 };
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);

    let lastFrame = 0;
    const interval = intense ? 42 : 78;

    const draw = (timestamp) => {
      if (prefersReducedMotion) {
        ctx.clearRect(0, 0, width, height);
        return;
      }

      if (timestamp - lastFrame < interval) {
        animationId = requestAnimationFrame(draw);
        return;
      }
      lastFrame = timestamp;

      ctx.fillStyle = isDark
        ? intense
          ? 'rgba(6, 8, 10, 0.14)'
          : 'rgba(6, 8, 10, 0.18)'
        : intense
          ? 'rgba(245, 248, 252, 0.2)'
          : 'rgba(245, 248, 252, 0.28)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;

      const stepX = intense ? 18 : 28;
      for (let i = 0; i < columns; i++) {
        const x = i * stepX;
        const y = drops[i] * fontSize;
        const char = MATRIX_CHARS[Math.floor(Math.random() * MATRIX_CHARS.length)];

        const dx = x - mouseRef.current.x;
        const dy = y - mouseRef.current.y;
        const dist = Math.hypot(dx, dy);
        const nearMouse = dist < 130;

        if (intense) {
          ctx.fillStyle = nearMouse
            ? isDark
              ? '#00d9f5'
              : '#0284c7'
            : isDark
              ? 'rgba(0, 245, 160, 0.72)'
              : 'rgba(5, 150, 105, 0.5)';
        } else {
          ctx.fillStyle = nearMouse
            ? isDark
              ? 'rgba(0, 217, 245, 0.42)'
              : 'rgba(2, 132, 199, 0.34)'
            : isDark
              ? 'rgba(0, 245, 160, 0.13)'
              : 'rgba(5, 150, 105, 0.12)';
        }

        ctx.fillText(char, x, y);

        if (nearMouse && Math.random() > 0.75) {
          drops[i] += 0.35;
        }

        if (y > height && Math.random() > (intense ? 0.965 : 0.985)) {
          drops[i] = 0;
        }
        drops[i] += intense ? 1 : 0.7;
      }

      animationId = requestAnimationFrame(draw);
    };

    animationId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [intense, isDark]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
