import { cn } from '@/lib/utils';

interface EdibleBadgeProps {
  edible: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export function EdibleBadge({ edible, size = 'md', className }: EdibleBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 font-semibold rounded-full',
        edible ? 'badge-edible' : 'badge-poisonous',
        size === 'sm' ? 'text-xs px-2 py-0.5' : 'text-sm px-3 py-1',
        className
      )}
    >
      {edible ? '✓ Ätlig' : '⚠️ Giftig'}
    </span>
  );
}
