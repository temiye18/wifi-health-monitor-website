import { cn } from '@/utils';

interface SectionHeadingProps {
  id: string;
  title: string;
  lead?: string;
  isCentered?: boolean;
  className?: string;
}

export default function SectionHeading({ id, title, lead, isCentered = false, className }: SectionHeadingProps) {
  return (
    <div className={cn('max-w-3xl', isCentered && 'mx-auto text-center', className)}>
      <h2 id={id} className="text-display font-semibold text-ink">
        {title}
      </h2>
      {lead && <p className={cn('mt-5 text-lead text-ink-3', isCentered && 'mx-auto max-w-2xl')}>{lead}</p>}
    </div>
  );
}
