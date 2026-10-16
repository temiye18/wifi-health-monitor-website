import Image from 'next/image';
import type { IScreen } from '@/interfaces';
import { cn } from '@/utils';

interface AppWindowProps {
  screen: IScreen;
  sizes: string;
  isPreloaded?: boolean;
  className?: string;
}

const FOCUS = {
  top: 'object-top',
  'top-left': 'object-left-top',
  'top-right': 'object-right-top',
  'bottom-right': 'object-right-bottom',
} as const;

export default function AppWindow({ screen, sizes, isPreloaded = false, className }: AppWindowProps) {
  return (
    <div
      className={cn(
        'rounded-frame bg-subtle p-1.5 shadow-window ring-1 ring-line-strong sm:p-2',
        className,
      )}
    >
      <Image
        src={screen.src}
        alt={screen.alt}
        width={screen.width}
        height={screen.height}
        sizes={sizes}
        preload={isPreloaded}
        loading={isPreloaded ? 'eager' : 'lazy'}
        className={cn('aspect-17/10 w-full rounded-window object-cover ring-1 ring-line', FOCUS[screen.focus])}
      />
    </div>
  );
}
