'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon } from '@hugeicons/core-free-icons';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { SHOWCASE_SCREENS } from '@/constants';
import { useActiveSection } from '@/hooks';
import { cn } from '@/utils';
import AppWindow from './app-window';

const SCREEN_IDS = SHOWCASE_SCREENS.map((item) => item.id);

export default function ShowcaseScroller() {
  const activeId = useActiveSection(SCREEN_IDS);
  const isReduced = useReducedMotion();
  const active = SHOWCASE_SCREENS.find((item) => item.id === activeId) ?? SHOWCASE_SCREENS[0];

  return (
    <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ol className="lg:col-span-5">
        {SHOWCASE_SCREENS.map((item) => {
          const isActive = item.id === active.id;
          return (
            <li key={item.id} id={item.id} className="py-8 lg:flex lg:min-h-144 lg:items-center lg:py-0">
              <div
                className={cn(
                  'w-full transition-[background-color,box-shadow,opacity] duration-500 ease-out-expo lg:rounded-panel lg:p-8',
                  isActive ? 'lg:bg-subtle lg:shadow-card lg:ring-1 lg:ring-line' : 'lg:opacity-45',
                )}
              >
                <h3 className="text-title font-semibold">
                  <span className="sr-only">{item.label}: </span>
                  {item.title}
                </h3>
                <ul className="mt-5 space-y-2.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5 text-base text-ink-2">
                      <HugeiconsIcon
                        icon={Tick02Icon}
                        size={18}
                        strokeWidth={2.2}
                        className="mt-0.5 shrink-0 text-brand-ink"
                        aria-hidden="true"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
                <AppWindow screen={item.screen} sizes="100vw" className="mt-8 lg:hidden" />
              </div>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-7 lg:block">
        <div className="sticky top-28">
          <div className="relative">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={active.id}
                initial={isReduced ? { opacity: 0 } : { opacity: 0, y: 24, scale: 0.97, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                exit={isReduced ? { opacity: 0 } : { opacity: 0, y: -16, scale: 0.98, filter: 'blur(6px)' }}
                transition={{ duration: isReduced ? 0.2 : 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <AppWindow screen={active.screen} sizes="(min-width: 1200px) 660px, 58vw" />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-6 flex gap-2" aria-hidden="true">
            {SHOWCASE_SCREENS.map((item) => (
              <span
                key={item.id}
                className={cn(
                  'h-1 flex-1 rounded-full transition-colors duration-500',
                  item.id === active.id ? 'bg-brand' : 'bg-line',
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
