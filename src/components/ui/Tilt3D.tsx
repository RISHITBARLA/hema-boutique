import type { PointerEvent, ReactNode } from 'react';

interface Tilt3DProps {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
  glare?: boolean;
}

export function Tilt3D({
  children,
  maxTilt = 6,
  className = '',
  glare = true,
}: Tilt3DProps) {
  function followPointer(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;

    // Measure the stationary wrapper so rotation never shifts the pointer's reference.
    const target = event.currentTarget;
    const rect = target.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    target.style.setProperty('--tilt-x', `${(1 - 2 * y) * maxTilt}deg`);
    target.style.setProperty('--tilt-y', `${(2 * x - 1) * maxTilt}deg`);
    if (glare) {
      target.style.setProperty('--light-x', `${x * 100}%`);
      target.style.setProperty('--light-y', `${y * 100}%`);
    }
    target.dataset.tilt = 'active';
  }

  function reset(event: PointerEvent<HTMLDivElement>) {
    delete event.currentTarget.dataset.tilt;
  }

  return (
    <div
      onPointerMove={followPointer}
      onPointerLeave={reset}
      onPointerCancel={reset}
      className={`tilt ${className}`}
    >
      <div className="tilt-surface relative h-full">
        {children}
        {glare && <div aria-hidden="true" className="tilt-light pointer-events-none absolute inset-0 z-20" />}
      </div>
    </div>
  );
}
