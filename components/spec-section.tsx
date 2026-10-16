import { HugeiconsIcon } from '@hugeicons/react';
import { SPEC_GROUPS } from '@/constants';
import SectionHeading from './section-heading';

export default function SpecSection() {
  return (
    <section aria-labelledby="spec-title" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <SectionHeading
        id="spec-title"
        title="Built for performance. Engineered for reliability."
        lead="The details, for technical readers."
      />
      <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
        {SPEC_GROUPS.map((group) => (
          <div key={group.title} >
            <h3 className="flex items-center gap-2.5 text-base font-semibold">
              <HugeiconsIcon icon={group.icon} size={20} strokeWidth={1.8} className="text-brand-ink" aria-hidden="true" />
              {group.title}
            </h3>
            <ul className="mt-4 space-y-2.5">
              {group.lines.map((line) => (
                <li key={line} className="text-body-sm leading-snug text-ink-3">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
