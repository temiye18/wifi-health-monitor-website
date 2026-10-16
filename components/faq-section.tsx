import { HugeiconsIcon } from '@hugeicons/react';
import { Add01Icon } from '@hugeicons/core-free-icons';
import { FAQ_ITEMS, LINKS } from '@/constants';

export default function FaqSection() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="interpolate-size mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 id="faq-title" className="text-display font-semibold">
            Questions? Answered.
          </h2>
          <p className="mt-5 text-lead text-ink-3">
            Can&apos;t find what you need?{' '}
            <a
              href={LINKS.issues}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-brand-ink underline decoration-brand-line hover:decoration-brand"
            >
              Open an issue on GitHub
            </a>
            .
          </p>
        </div>

        <div className="divide-y divide-line rounded-panel bg-surface px-6 shadow-card ring-1 ring-line sm:px-8 lg:col-span-8">
          {FAQ_ITEMS.map((item) => (
            <details key={item.question} className="faq-item group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-base font-medium text-ink sm:text-lg">
                {item.question}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-subtle text-ink-2 transition-[transform,background-color] duration-500 ease-out-expo group-open:rotate-45 group-open:bg-brand-soft group-open:text-brand-ink">
                  <HugeiconsIcon icon={Add01Icon} size={16} strokeWidth={2.2} aria-hidden="true" />
                </span>
              </summary>
              <p className="max-w-prose pr-12 pb-6 text-base leading-relaxed text-ink-3">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
