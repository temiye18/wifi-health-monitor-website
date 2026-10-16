import { HugeiconsIcon } from '@hugeicons/react';
import { GithubIcon } from '@hugeicons/core-free-icons';
import { FOOTER_GROUPS, LINKS, RELEASE } from '@/constants';
import BrandMark from './brand-mark';

export default function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <BrandMark />
          <p className="mt-4 max-w-xs text-body-sm leading-relaxed text-ink-3">
            A free, open-source WiFi health check for Windows. Your data never leaves your PC.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
          {FOOTER_GROUPS.map((group) => (
            <div key={group.title}>
              <h2 className="font-sans text-sm font-semibold text-ink">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((link) => {
                  const isExternal = link.href.startsWith('http');
                  return (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        target={isExternal ? '_blank' : undefined}
                        rel={isExternal ? 'noreferrer' : undefined}
                        className="text-body-sm text-ink-3 transition-colors hover:text-ink"
                      >
                        {link.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-6 sm:px-6">
          <p className="text-sm text-ink-3">
            © 2025 {RELEASE.name}. Free and open source.
          </p>
          <a
            href={LINKS.repo}
            target="_blank"
            rel="noreferrer"
            aria-label="WiFi Health Monitor on GitHub"
            className="flex size-9 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-subtle hover:text-ink"
          >
            <HugeiconsIcon icon={GithubIcon} size={20} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
