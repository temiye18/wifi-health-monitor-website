import { PROBLEMS } from '@/constants';
import SectionHeading from './section-heading';

export default function ProblemSection() {
  return (
    <section aria-labelledby="problem-title" className="mx-auto max-w-6xl px-4 pt-24 pb-24 sm:px-6 lg:pt-32 lg:pb-32">
      <SectionHeading
        id="problem-title"
        title="Sound familiar?"
        lead="Three questions every home WiFi owner asks. Without data, every answer is a guess."
      />

      <ol className="mt-14 border-t border-line">
        {PROBLEMS.map((problem) => (
          <li
            key={problem.question}
            className="grid gap-3 border-b border-line py-9 md:grid-cols-12 md:items-baseline md:gap-8"
          >
            <h3 className="text-title font-semibold md:col-span-5">{problem.question}</h3>
            <p className="max-w-xl text-lead text-ink-3 md:col-span-7">{problem.story}</p>
          </li>
        ))}
      </ol>

      <p className="mt-14 font-display text-title font-semibold text-ink">
        You deserve <span className="text-brand-ink">answers</span>, not guesswork.
      </p>
    </section>
  );
}
