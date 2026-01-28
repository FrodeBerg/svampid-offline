import { useNavigate } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Mushroom } from '@/data/mushrooms';
import { EdibleBadge } from './EdibleBadge';
import { cn } from '@/lib/utils';

interface MushroomCardProps {
  mushroom: Mushroom;
  showChevron?: boolean;
  className?: string;
  children?: React.ReactNode;
}

export function MushroomCard({ mushroom, showChevron = true, className, children }: MushroomCardProps) {
  const navigate = useNavigate();

  return (
    <button
      onClick={() => navigate(`/library/${mushroom.id}`)}
      className={cn(
        'card-nature w-full flex items-center gap-4 text-left',
        'transition-all duration-200 hover:shadow-lifted active:scale-[0.98]',
        'touch-manipulation',
        className
      )}
    >
      <img
        src={mushroom.image}
        alt={mushroom.name}
        className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-foreground text-lg truncate">
          {mushroom.name}
        </h3>
        <p className="text-sm text-muted-foreground italic truncate">
          {mushroom.latinName}
        </p>
        <div className="mt-2 flex items-center gap-2 flex-wrap">
          <EdibleBadge edible={mushroom.edible} size="sm" />
          {children}
        </div>
      </div>
      {showChevron && (
        <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
      )}
    </button>
  );
}
