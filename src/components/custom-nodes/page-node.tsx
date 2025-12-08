"use client";

import { Handle, Position, type NodeProps } from 'reactflow';
import { PageData } from '@/lib/initial-data';
import { cn } from '@/lib/utils';
import { Card, CardTitle } from '@/components/ui/card';

const PageNode = ({ data }: NodeProps<PageData>) => {
  const levelColor =
    data.level === 2
      ? 'bg-accent/40 border-accent/80'
      : 'bg-secondary border-border';
  
  const handleColor =
    data.level === 2
      ? '!bg-accent'
      : '!bg-gray-400';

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
