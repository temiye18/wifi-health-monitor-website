import { RELEASE } from '@/constants';
import LogoMark from './logo-mark';

export default function BrandMark() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="drop-shadow-sm" />
      <span className="font-display text-wordmark font-semibold tracking-tight text-ink">{RELEASE.name}</span>
    </span>
  );
}
