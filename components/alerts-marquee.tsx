import { HugeiconsIcon } from '@hugeicons/react';
import {
  Alert02Icon,
  AiBrain01Icon,
  RadioIcon,
  SecurityCheckIcon,
  Wifi01Icon,
} from '@hugeicons/core-free-icons';
import { cn } from '@/utils';

const ALERTS = [
  { icon: Wifi01Icon, text: 'Weak signal warning', tone: 'bg-warn-soft text-warn-ink' },
  { icon: RadioIcon, text: '5 GHz upgrade recommendation', tone: 'bg-brand-soft text-brand-ink' },
  { icon: Alert02Icon, text: 'Channel optimisation suggestion', tone: 'bg-brand-soft text-brand-ink' },
  { icon: SecurityCheckIcon, text: 'Security: your network uses WPA2', tone: 'bg-health-soft text-health-ink' },
  { icon: AiBrain01Icon, text: 'Network congestion expected during this hour', tone: 'bg-warn-soft text-warn-ink' },
];

export default function AlertsMarquee() {
  return (
    <div className="marquee-mask -mx-8 overflow-hidden">
      <div className="flex w-max gap-3 px-8 motion-safe:animate-marquee motion-safe:hover:[animation-play-state:paused]">
        {[...ALERTS, ...ALERTS].map((alert, index) => (
          <p
            key={`${alert.text}-${index}`}
            aria-hidden={index >= ALERTS.length ? 'true' : undefined}
            className="flex shrink-0 items-center gap-3 rounded-full bg-surface py-2 pr-5 pl-2 text-sm text-ink-2 shadow-card ring-1 ring-line"
          >
            <span className={cn('flex size-8 items-center justify-center rounded-full', alert.tone)}>
              <HugeiconsIcon icon={alert.icon} size={16} strokeWidth={2} aria-hidden="true" />
            </span>
            {alert.text}
          </p>
        ))}
      </div>
    </div>
  );
}
