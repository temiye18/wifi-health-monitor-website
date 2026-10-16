'use client';

import { ReactLenis } from 'lenis/react';
import { useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

interface SmoothScrollProps {
  children: ReactNode;
}

export default function SmoothScroll({ children }: SmoothScrollProps) {
  const isReduced = useReducedMotion() ?? false;
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: !isReduced, anchors: { offset: -88 } }}>
      {children}
    </ReactLenis>
  );
}
