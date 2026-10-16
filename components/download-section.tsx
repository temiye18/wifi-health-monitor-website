import { HugeiconsIcon } from '@hugeicons/react';
import { BookOpen01Icon, GithubIcon, Tick02Icon, WindowsNewIcon } from '@hugeicons/core-free-icons';
import { DOWNLOAD_FACTS, DOWNLOAD_PROMISES, LINKS } from '@/constants';
import ActionLink from './action-link';

export default function DownloadSection() {
  return (
    <section id="download" aria-labelledby="download-title" className="px-3 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-panel bg-surface px-5 py-20 shadow-card ring-1 ring-brand-line sm:px-12 lg:py-28">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="download-title" className="text-display font-semibold text-ink">
              Stop living with WiFi uncertainty.
            </h2>
            <p className="mt-5 max-w-xl text-lead text-ink-3">
              Download WiFi Health Monitor now and take control of your network.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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
                className="h-13 px-6 text-base"
              />
              <ActionLink
                href="#setup"
                icon={BookOpen01Icon}
                label="Setup guide"
                variant="outline"
                className="h-13 px-6 text-base"
              />
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {DOWNLOAD_PROMISES.map((promise) => (
                <li key={promise} className="flex items-center gap-1.5 text-sm font-medium text-ink-2">
                  <HugeiconsIcon icon={Tick02Icon} size={16} strokeWidth={2.4} className="text-brand-ink" aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
          </div>

          <dl className="divide-y divide-line border-y border-line lg:col-span-5">
            {DOWNLOAD_FACTS.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-6 py-3.5">
                <dt className="text-sm text-ink-3">{fact.label}</dt>
                <dd className="text-right text-body-sm font-semibold text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
