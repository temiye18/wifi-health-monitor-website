'use client';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { ANALYTICS_SCREEN, HERO_MOBILE_CROP } from '@/constants';
import AppWindow from './app-window';
import ScreenCrop from './screen-crop';

export default function HeroProduct() {
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ['start end', 'start 0.25'] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [22, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1]);

  return (
    <div ref={frameRef} className="relative mx-auto mt-14 max-w-6xl perspective-stage sm:mt-20">
      <ScreenCrop crop={HERO_MOBILE_CROP} className="sm:hidden" />
      <motion.div
        style={{ rotateX, scale }}
        className="hidden origin-bottom transform-3d motion-reduce:transform-none! sm:block"
      >
        <AppWindow screen={ANALYTICS_SCREEN} isPreloaded sizes="(min-width: 1200px) 1152px, 100vw" />
      </motion.div>
    </div>
  );
}
