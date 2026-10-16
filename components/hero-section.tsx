import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowRight01Icon, GithubIcon, Tick02Icon, WindowsNewIcon } from '@hugeicons/core-free-icons';
import { HERO_FACTS, LINKS, RELEASE } from '@/constants';
import ActionLink from './action-link';
import HeroProduct from './hero-product';

export default function HeroSection() {
  return (
    <section id="top" aria-labelledby="hero-title" className="relative isolate overflow-x-clip px-4 pt-36 pb-16 sm:px-6 sm:pt-48 sm:pb-36">
      <div className="mx-auto max-w-4xl text-center">
        <h1 id="hero-title" className="text-hero font-semibold font-stretch-semi-expanded text-ink motion-safe:animate-rise-in">
          Stop guessing.
          <br />
          <span className="text-ink-3">Start knowing.</span>
        </h1>

        <p className="mx-auto mt-7 max-w-2xl text-lead text-ink-2 motion-safe:animate-rise-in motion-safe:hero-stagger-1">
          Your WiFi, finally transparent. Real-time monitoring, AI-powered predictions and ISP throttling
          detection, all in one free app for Windows.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row motion-safe:animate-rise-in motion-safe:hero-stagger-2">
          <ActionLink
            href={LINKS.release}
            isExternal
            icon={WindowsNewIcon}
            label="Download for Windows"
            className="h-13 px-7 text-base"
          />
          <ActionLink
            href={LINKS.repo}
            isExternal
            icon={GithubIcon}
            label="View on GitHub"
            variant="outline"
            hasArrow
            className="h-13 px-7 text-base"
          />
        </div>

        <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-ink-3 motion-safe:animate-rise-in motion-safe:hero-stagger-3">
          {HERO_FACTS.map((fact) => (
            <li key={fact} className="flex items-center gap-1.5">
              <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} className="text-brand-ink" aria-hidden="true" />
              {fact}
            </li>
          ))}
          <li>
            <a
              href={LINKS.release}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-1 font-medium text-brand-ink hover:text-ink"
            >
              v{RELEASE.version}: now with ML.NET forecasts
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                size={14}
                strokeWidth={2.2}
                aria-hidden="true"
                className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
              />
            </a>
          </li>
        </ul>
      </div>

      <div className="relative motion-safe:animate-rise-in motion-safe:hero-stagger-4">
        <div aria-hidden="true" className="hero-stage" />
        <HeroProduct />
      </div>
    </section>
  );
}
