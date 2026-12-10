import { motion, useScroll, useSpring } from 'framer-motion';

export default function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
    >
      <motion.div
        style={{ scaleX }}
        className="h-full origin-left bg-gradient-to-r from-[#00f5a0] via-[#00d9f5] to-[#00f5a0] shadow-[0_0_12px_rgba(0,245,160,0.7)]"
      />
    </div>
  );
}
