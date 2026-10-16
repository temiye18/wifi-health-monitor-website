import Image from 'next/image';
import type { IScreenCrop } from '@/interfaces';
import { cn } from '@/utils';

interface ScreenCropProps {
  crop: IScreenCrop;
  isPreloaded?: boolean;
  className?: string;
}

export default function ScreenCrop({ crop, isPreloaded = false, className }: ScreenCropProps) {
  const { screen } = crop;
  return (
    <figure
      className={cn('relative overflow-hidden rounded-2xl bg-surface shadow-window ring-1 ring-line-strong', className)}
      style={{ aspectRatio: `${crop.width} / ${crop.height}` }}
    >
      <Image
        src={screen.src}
        alt={crop.alt}
        width={screen.width}
        height={screen.height}
        sizes={`${screen.width}px`}
        preload={isPreloaded}
        loading={isPreloaded ? 'eager' : 'lazy'}
        className="absolute max-w-none"
        style={{
          width: `${(screen.width / crop.width) * 100}%`,
          left: `${-(crop.x / crop.width) * 100}%`,
          top: `${-(crop.y / crop.height) * 100}%`,
        }}
      />
    </figure>
  );
}
