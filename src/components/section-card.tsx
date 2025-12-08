"use client";

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

type SectionCardProps = {
  id: string;
  title: string;
  isHero?: boolean;
};

const SectionCard = ({ id, title, isHero = false }: SectionCardProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    zIndex: isDragging ? 10 : 'auto',
  };

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
        <Card
          className={cn(
            'p-2 flex items-center justify-between bg-card/80 backdrop-blur-sm cursor-grab active:cursor-grabbing',
            isDragging && 'shadow-lg ring-2 ring-primary',
            isHero && 'bg-accent/30 border-accent/60'
          )}
        >
          <span className="text-sm font-medium">{title}</span>
          <div {...listeners} className="p-1 text-muted-foreground" aria-label={`Drag ${title} section`}>
            <GripVertical className="h-5 w-5" />
          </div>
        </Card>
    </div>
  );
};

export default SectionCard;
