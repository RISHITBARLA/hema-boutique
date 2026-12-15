import { useRef, useState, type ReactNode } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
  glare?: boolean;
}

/**
 * Lightweight GPU-accelerated 3D perspective tilt wrapper.
 * Automatically disables motion when prefers-reduced-motion is enabled.
 */
export function Tilt3D({
  children,
  maxTilt = 6,
  className = '',
  glare = true,
}: Tilt3DProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState(
    'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTransform(
      `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
    );
    if (glare) {
      setGlarePos({ x: px * 100, y: py * 100, opacity: 0.16 });
    }
  };

  const handleMouseLeave = () => {
    setTransform(
      'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    );
    if (glare) {
      setGlarePos((prev) => ({ ...prev, opacity: 0 }));
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transformStyle: 'preserve-3d' }}
      className={[
        'relative transition-transform duration-300 ease-out will-change-transform',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {children}
      {glare ? (
        <div
          aria-hidden="true"
          style={{
            opacity: glarePos.opacity,
            background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(230, 201, 129, 0.55), transparent 60%)`,
          }}
          className="pointer-events-none absolute inset-0 z-20 rounded-md transition-opacity duration-300"
        />
      ) : null}
    </div>
  );
}
