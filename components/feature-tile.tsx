import { HugeiconsIcon } from '@hugeicons/react';
import { Tick02Icon } from '@hugeicons/core-free-icons';
import type { IFeature } from '@/interfaces';
import { cn } from '@/utils';
import FeatureVisual from './feature-visual';

interface FeatureTileProps {
  feature: IFeature;
}

const SPANS = {
  wide: 'lg:col-span-7',
  narrow: 'lg:col-span-5',
  third: 'lg:col-span-4',
  full: 'lg:col-span-12',
} as const;

export default function FeatureTile({ feature }: FeatureTileProps) {
  const isFull = feature.span === 'full';
  const hasVisual = Boolean(feature.crop) || feature.id === 'alerts';
  return (
    <li
      className={cn(
        'group flex flex-col gap-8 overflow-hidden rounded-panel bg-surface p-7 shadow-card ring-1 ring-line transition-[box-shadow,transform] duration-500 ease-out-expo hover:-translate-y-1 hover:shadow-card-hover sm:p-8',
        SPANS[feature.span],
        isFull && 'lg:flex-row lg:items-center lg:gap-12',
        feature.isVisualFirst && 'flex-col-reverse justify-end',
      )}
    >
      <div className={cn('flex flex-col', isFull && 'lg:w-5/12 lg:shrink-0')}>
        <h3 className="text-title font-semibold">{feature.title}</h3>
        <p className="mt-2 text-base text-ink-3">{feature.tagline}</p>
        <ul
          className={cn(
            'mt-6 grid gap-x-6',
            feature.span === 'wide' && 'sm:grid-cols-2',
            hasVisual ? 'gap-y-2' : 'gap-y-0 divide-y divide-line border-y border-line',
          )}
        >
          {feature.points.map((point) => (
            <li
              key={point}
              className={cn('flex items-start gap-2 text-ink-2', hasVisual ? 'text-sm' : 'py-3.5 text-base')}
            >
              <HugeiconsIcon
                icon={Tick02Icon}
                size={16}
                strokeWidth={2.4}
                className="mt-0.5 shrink-0 text-brand-ink"
                aria-hidden="true"
              />
              {point}
            </li>
          ))}
        </ul>
      </div>
      {hasVisual && (
        <div className={cn(!feature.isVisualFirst && 'mt-auto', isFull && 'min-w-0 flex-1 lg:mt-0 lg:self-center')}>
          <FeatureVisual feature={feature} />
        </div>
      )}
    </li>
  );
}
