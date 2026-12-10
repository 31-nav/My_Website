import { useRef, useState } from 'react';
import { soundEngine } from '../utils/sound';

export default function SpotlightCard({
  children,
  className = '',
  tilt = true,
  spotlightColor = 'rgba(5, 150, 105, 0.12)',
  onClick,
  as: Component = 'div',
  ...props
}) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const [tiltStyle, setTiltStyle] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCoords({ x, y, active: true });

    if (tilt) {
      const canHover = window.matchMedia('(hover: hover)').matches;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (canHover && !reduced) {
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateY = ((x - centerX) / centerX) * 4;
        const rotateX = -((y - centerY) / centerY) * 4;
        setTiltStyle({ rotateX, rotateY });
      }
    }
  };

  const handleMouseEnter = () => {
    soundEngine.playHover();
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setTiltStyle({ rotateX: 0, rotateY: 0 });
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform: tilt
          ? `perspective(950px) rotateX(${tiltStyle.rotateX}deg) rotateY(${tiltStyle.rotateY}deg)`
          : undefined,
        transition: coords.active
          ? 'transform 140ms ease-out, border-color 200ms ease, box-shadow 200ms ease'
          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 200ms ease, box-shadow 200ms ease',
      }}
      className={`group relative overflow-hidden rounded-2xl glass-surface ${className}`}
      {...props}
    >
      {/* Cursor-tracking radial spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 60%)`,
        }}
      />
      {/* Specular glass edge highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:via-[#00f5a0]/40"
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
