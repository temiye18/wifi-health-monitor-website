import { HugeiconsIcon } from '@hugeicons/react';
import { InformationCircleIcon } from '@hugeicons/core-free-icons';
import { SETUP_NOTES, SETUP_STEPS } from '@/constants';
import SectionHeading from './section-heading';

export default function SetupSection() {
  return (
    <section id="setup" aria-labelledby="setup-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        id="setup-title"
        title="Simple setup. Powerful insights. In under 60 seconds."
        lead="No installer, no account, no settings to learn."
        isCentered
      />

      <ol className="relative mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
        <span aria-hidden="true" className="absolute top-6 right-1/8 left-1/8 hidden h-px bg-line md:block">
          <span className="grow-on-view block h-full w-full bg-brand" />
        </span>
        {SETUP_STEPS.map((step, index) => (
          <li key={step.title} className="relative flex flex-col md:items-center md:text-center">
            <span className="relative flex size-12 items-center justify-center rounded-2xl bg-surface text-brand-ink shadow-card ring-1 ring-line">
              <HugeiconsIcon icon={step.icon} size={22} strokeWidth={1.8} aria-hidden="true" />
              <span className="absolute -top-2 -right-2 flex size-5 items-center justify-center rounded-full bg-ink text-micro font-semibold text-canvas tabular">
                {index + 1}
              </span>
            </span>
            <h3 className="mt-6 text-lg font-semibold tracking-tight">{step.title}</h3>
            <p className="mt-2 max-w-xs text-base leading-relaxed text-ink-3">{step.detail}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 rounded-panel bg-surface p-7 shadow-card ring-1 ring-line sm:p-8">
        <h3 className="flex items-center gap-2.5 text-base font-semibold">
          <HugeiconsIcon icon={InformationCircleIcon} size={20} strokeWidth={2} className="text-brand-ink" aria-hidden="true" />
          Good to know
        </h3>
        <ul className="mt-5 grid gap-4 md:grid-cols-3 md:gap-8">
          {SETUP_NOTES.map((note) => (
            <li key={note} className="text-body-sm leading-relaxed text-ink-3">
              {note}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
