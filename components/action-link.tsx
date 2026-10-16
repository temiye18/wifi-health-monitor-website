import { HugeiconsIcon, type IconSvgElement } from '@hugeicons/react';
import { ArrowRight01Icon } from '@hugeicons/core-free-icons';
import type { ActionVariant } from '@/types';
import { cn } from '@/utils';

interface ActionLinkProps {
  href: string;
  label: string;
  icon?: IconSvgElement;
  variant?: ActionVariant;
  hasArrow?: boolean;
  isExternal?: boolean;
  className?: string;
}

const VARIANTS = {
  brand: 'bg-brand text-on-brand shadow-button-brand hover:bg-brand-strong',
  outline: 'bg-surface text-ink ring-1 ring-line-strong shadow-button hover:bg-subtle hover:ring-ink-3/40',
} as const;

export default function ActionLink({
  href,
  label,
  icon,
  variant = 'brand',
  hasArrow = false,
  isExternal = false,
  className,
}: ActionLinkProps) {
  return (
    <a
      href={href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noreferrer' : undefined}
      className={cn(
        'group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-body-sm font-medium whitespace-nowrap transition-[background-color,box-shadow,transform] duration-300 ease-out-expo active:scale-98',
        VARIANTS[variant],
        className,
      )}
    >
      {icon && <HugeiconsIcon icon={icon} size={18} strokeWidth={2} aria-hidden="true" />}
      {label}
      {hasArrow && (
        <HugeiconsIcon
          icon={ArrowRight01Icon}
          size={16}
          strokeWidth={2.2}
          aria-hidden="true"
          className="-mr-1 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5"
        />
      )}
    </a>
  );
}
