import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Hairline scroll-progress indicator pinned to the top viewport edge.
 */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />;
}

/**
 * Subtle pointer-reactive ambient glow on desktop viewports.
 */
export function CursorSpotlight() {
  const [pos, setPos] = useState({ x: -600, y: -600 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return undefined;

    const handleMove = (event) => {
      setPos({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  return (
    <div
      className="cursor-spotlight"
      aria-hidden="true"
      style={{
        background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, rgba(59, 130, 246, 0.08), rgba(139, 92, 246, 0.03) 40%, transparent 72%)`,
      }}
    />
  );
}

export const SECTION_REVEAL = {
  initial: { opacity: 0, y: 26 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.14 },
  transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
};
