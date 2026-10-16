'use client';

import { HugeiconsIcon } from '@hugeicons/react';
import { Cancel01Icon, Download04Icon, GithubIcon, Menu01Icon } from '@hugeicons/core-free-icons';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { LINKS, NAV_LINKS } from '@/constants';
import { useIsScrolled } from '@/hooks';
import { cn } from '@/utils';
import ActionLink from './action-link';
import BrandMark from './brand-mark';

export default function SiteNav() {
  const isScrolled = useIsScrolled(24);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className={cn(
          'mx-auto flex h-14 max-w-6xl items-center gap-6 rounded-full pr-2 pl-4 transition-[background-color,box-shadow,backdrop-filter] duration-500 ease-out-expo',
          isScrolled || isMenuOpen
            ? 'bg-surface/80 shadow-nav ring-1 ring-line backdrop-blur-xl'
            : 'bg-transparent ring-1 ring-transparent',
        )}
      >
        <a href="#top" onClick={closeMenu} className="mr-auto rounded-lg">
          <BrandMark />
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-ink-2 transition-colors duration-200 hover:bg-subtle hover:text-ink"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <a
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
            aria-label="WiFi Health Monitor on GitHub"
            className="hidden size-10 items-center justify-center rounded-full text-ink-2 transition-colors hover:bg-subtle hover:text-ink sm:flex"
          >
            <HugeiconsIcon icon={GithubIcon} size={20} strokeWidth={1.8} aria-hidden="true" />
          </a>
          <ActionLink
            href={LINKS.release}
            isExternal
            icon={Download04Icon}
            label="Download"
            className="hidden h-10 px-4.5 text-sm sm:inline-flex"
          />
          <button
            type="button"
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
            className="flex size-10 items-center justify-center rounded-full text-ink transition-colors hover:bg-subtle md:hidden"
          >
            <HugeiconsIcon icon={isMenuOpen ? Cancel01Icon : Menu01Icon} size={22} strokeWidth={1.8} aria-hidden="true" />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -6, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2 max-w-6xl rounded-panel bg-surface/95 p-3 shadow-nav ring-1 ring-line backdrop-blur-xl md:hidden"
          >
            <ul>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-xl px-4 py-3 text-base font-medium text-ink hover:bg-subtle"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-line pt-3">
              <ActionLink href={LINKS.repo} isExternal icon={GithubIcon} label="GitHub" variant="outline" />
              <ActionLink href={LINKS.release} isExternal icon={Download04Icon} label="Download" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
