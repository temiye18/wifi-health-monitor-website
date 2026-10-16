'use client';

import { useMotionValueEvent, useScroll } from 'motion/react';
import { useState } from 'react';

export function useIsScrolled(threshold: number) {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (value) => setIsScrolled(value > threshold));
  return isScrolled;
}
