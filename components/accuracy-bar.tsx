interface AccuracyBarProps {
  low: number;
  high: number;
}

export default function AccuracyBar({ low, high }: AccuracyBarProps) {
  return (
    <figure>
      <figcaption className="flex items-baseline justify-between">
        <span className="text-sm text-ink-3">Measured accuracy</span>
        <span className="font-display text-2xl font-semibold tracking-tight tabular">
          {low}–{high}%
        </span>
      </figcaption>
      <div
        role="img"
        aria-label={`Accuracy between ${low} and ${high} percent`}
        className="relative mt-3 h-2.5 overflow-hidden rounded-full bg-subtle ring-1 ring-line"
      >
        <div
          className="grow-on-view absolute inset-y-0 rounded-full bg-brand"
          style={{ left: `${low}%`, right: `${100 - high}%` }}
        />
      </div>
      <div aria-hidden="true" className="mt-2 flex justify-between font-mono text-xs text-ink-3 tabular">
        <span>0%</span>
        <span>50%</span>
        <span>100%</span>
      </div>
    </figure>
  );
}
