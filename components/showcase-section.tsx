import SectionHeading from './section-heading';
import ShowcaseScroller from './showcase-scroller';

export default function ShowcaseSection() {
  return (
    <section id="in-action" aria-labelledby="in-action-title" className="border-y border-line bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:py-32">
        <SectionHeading
          id="in-action-title"
          title="See it in action."
          lead="A simple interface with deep insights. Scroll through the four screens you will use most."
        />
        <ShowcaseScroller />
      </div>
    </section>
  );
}
