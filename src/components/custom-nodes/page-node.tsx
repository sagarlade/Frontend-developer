"use client";

import { Handle, Position, type NodeProps } from 'reactflow';
import { PageData } from '@/lib/initial-data';
import { cn } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';

const levelColors = [
    'bg-primary/20 border-primary/80', // level 1 (home)
    'bg-accent/40 border-accent/80', // level 2
    'bg-secondary border-border', // level 3
    'bg-muted border-border', // level 4
]

const handleColors = [
    '!bg-primary',
    '!bg-accent',
    '!bg-gray-400',
    '!bg-gray-300',
]

const PageNode = ({ data }: NodeProps<PageData>) => {
  const levelColor = levelColors[data.level - 1] || levelColors[levelColors.length - 1];
  const handleColor = handleColors[data.level - 1] || handleColors[handleColors.length - 1];

  return (
    <Card
      className={cn(
        'w-[180px] h-[60px] flex items-center justify-center border-2 shadow-md',
        levelColor
      )}
    >
      <Handle type="target" position={Position.Top} className={cn(handleColor)} />
      <CardTitle className="text-base font-semibold">{data.label}</CardTitle>
      <Handle type="source" position={Position.Bottom} className={cn(handleColor)} />
    </Card>
  );
};

export default PageNode;
