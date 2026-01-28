import { cn } from '@/lib/utils';
import { ConfidenceLevel } from '@/data/mushrooms';

interface ConfidenceBadgeProps {
  confidence: ConfidenceLevel;
  className?: string;
}

export function ConfidenceBadge({ confidence, className }: ConfidenceBadgeProps) {
  const badgeClass = {
    'Hög': 'badge-confidence-high',
    'Medel': 'badge-confidence-medium',
    'Låg': 'badge-confidence-low',
  }[confidence];

  return (
    <span className={cn(badgeClass, className)}>
      {confidence} säkerhet
    </span>
  );
}
