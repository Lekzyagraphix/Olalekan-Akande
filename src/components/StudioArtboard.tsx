import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';

interface SelectionHandlesProps {
  active?: boolean;
  tone?: 'red' | 'dark' | 'light';
}

/**
 * Tactile corner selection anchor handles matching a live design canvas artboard.
 */
export function SelectionHandles({
  active = false,
  tone = 'red',
}: SelectionHandlesProps) {
  const borderColor =
    tone === 'red'
      ? 'border-[#E31B23]'
      : tone === 'light'
      ? 'border-white'
      : 'border-[#111111]';

  const visibility = active
    ? 'opacity-100 scale-100'
    : 'opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100';

  const baseClass = `pointer-events-none absolute w-2 h-2 bg-white border-[1.5px] ${borderColor} transition-all duration-200 z-20 ${visibility}`;

  return (
    <>
      <span aria-hidden="true" className={`${baseClass} -top-1 -left-1`} />
      <span aria-hidden="true" className={`${baseClass} -top-1 -right-1`} />
      <span aria-hidden="true" className={`${baseClass} -bottom-1 -left-1`} />
      <span aria-hidden="true" className={`${baseClass} -bottom-1 -right-1`} />
    </>
  );
}

interface StudioWindowBarProps {
  fileName: string;
  zoomLabel?: string;
  monogram?: string;
  dark?: boolean;
}

export function StudioWindowBar({
  fileName,
  zoomLabel = '100%',
  monogram = 'AO',
  dark = false,
}: StudioWindowBarProps) {
  return (
    <div
      className={`h-10 px-4 flex items-center justify-between gap-4 border-b text-xs ${
        dark
          ? 'bg-[#181818] border-white/10 text-white/75'
          : 'bg-[#F4F4F4] border-black/10 text-[#555555]'
      }`}
    >
      <div className="flex items-center gap-2 shrink-0">
        <span className="w-2.5 h-2.5 rounded-full bg-[#E31B23]" />
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            dark ? 'bg-white/25' : 'bg-black/20'
          }`}
        />
        <span
          className={`w-2.5 h-2.5 rounded-full ${
            dark ? 'bg-white/15' : 'bg-black/10'
          }`}
        />
      </div>

      <span className="font-mono-num text-[11px] font-medium truncate">
        {fileName}
      </span>

      <div className="flex items-center gap-2.5 shrink-0">
        <span className="font-mono-num text-[10px] opacity-65">{zoomLabel}</span>
        <span className="w-5 h-5 rounded-full bg-[#E31B23] text-white font-display text-[9px] font-extrabold flex items-center justify-center">
          {monogram}
        </span>
      </div>
    </div>
  );
}

interface MagneticWrapperProps {
  children: React.ReactNode;
  className?: string;
  strength?: number;
}

/**
 * Spring-physics subtle magnetic cursor attraction for primary interactive elements.
 */
export function MagneticWrapper({
  children,
  className = '',
  strength = 0.24,
}: MagneticWrapperProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 260, damping: 20, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 260, damping: 20, mass: 0.4 });

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const offsetX = e.clientX - (rect.left + rect.width / 2);
    const offsetY = e.clientY - (rect.top + rect.height / 2);
    x.set(offsetX * strength);
    y.set(offsetY * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
