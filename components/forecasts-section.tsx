import { HugeiconsIcon } from '@hugeicons/react';
import { Alert02Icon, ArrowRight01Icon, Tick02Icon } from '@hugeicons/core-free-icons';
import { FORECAST_EXAMPLES, FORECAST_PHASES } from '@/constants';
import AccuracyBar from './accuracy-bar';
import SectionHeading from './section-heading';

export default function ForecastsSection() {
  return (
    <section id="forecasts" aria-labelledby="forecasts-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        id="forecasts-title"
        title="Not just monitoring. Predicting."
        lead="The hybrid engine does not only tell you what is happening. It tells you what is about to happen."
        isCentered
      />

      <div className="mt-16 grid gap-4 lg:grid-cols-12">
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:col-span-8">
          {FORECAST_PHASES.map((phase, index) => (
            <li
              key={phase.name}
              className="flex flex-col gap-5 rounded-panel bg-surface p-7 shadow-card ring-1 ring-line sm:p-8"
            >
              <div>
                <h3 className="text-title font-semibold">{phase.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-brand-ink">
                  Phase {index + 1} · {phase.when}
                </p>
              </div>
              <ul className="space-y-2.5">
                {phase.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-base text-ink-2">
                    <HugeiconsIcon
                      icon={Tick02Icon}
                      size={16}
                      strokeWidth={2.4}
                      className="mt-1 shrink-0 text-brand-ink"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
              <p className="text-sm text-ink-3">{phase.note}</p>
              <div className="mt-auto pt-2">
                <AccuracyBar low={phase.accuracyLow} high={phase.accuracyHigh} />
              </div>
            </li>
          ))}
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 z-10 hidden size-10 -translate-1/2 items-center justify-center rounded-full bg-surface text-brand-ink shadow-card ring-1 ring-line sm:flex"
          >
            <HugeiconsIcon icon={ArrowRight01Icon} size={18} strokeWidth={2.2} />
          </span>
        </ol>

        <div className="flex flex-col pt-2 lg:col-span-4 lg:pl-6">
          <h3 className="text-title font-semibold">Real predictions you will see</h3>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {FORECAST_EXAMPLES.map((example) => (
              <li key={example} className="flex gap-3 py-5 text-base leading-snug text-ink-2">
                <HugeiconsIcon
                  icon={Alert02Icon}
                  size={20}
                  strokeWidth={2}
                  className="mt-0.5 shrink-0 text-warn"
                  aria-hidden="true"
                />
                <q className="before:content-none after:content-none">{example}</q>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
