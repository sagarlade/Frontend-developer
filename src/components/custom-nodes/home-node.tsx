"use client";

import { Handle, Position, useReactFlow, type NodeProps } from 'reactflow';
import {
  DndContext,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from '@dnd-kit/sortable';

import { HomeNodeData } from '@/lib/initial-data';
import SectionCard from '../section-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const HomeNode = ({ id, data }: NodeProps<HomeNodeData>) => {
  const { setNodes } = useReactFlow();
  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = data.sections.findIndex((s) => s.id === active.id);
      const newIndex = data.sections.findIndex((s) => s.id === over.id);
      const newSections = arrayMove(data.sections, oldIndex, newIndex);

      setNodes((nds) =>
        nds.map((node) => {
          if (node.id === id) {
            return {
              ...node,
              data: {
                ...node.data,
                sections: newSections,
              },
            };
          }
          return node;
        })
      );
    }
  };

  return (
    <Card className="w-[260px] bg-primary/20 border-2 border-primary/80 shadow-xl">
      <CardHeader>
        <CardTitle className="text-center text-lg font-bold text-primary-foreground">{data.label}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground text-center mb-4">Drag to reorder sections</p>
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext items={data.sections} strategy={verticalListSortingStrategy}>
            <div className="space-y-2">
              {data.sections.map((section) => (
                <SectionCard key={section.id} id={section.id} title={section.title} isHero={section.id === 'hero'} />
              ))}
            </div>
          </SortableContext>
        </DndContext>
      </CardContent>
      <Handle type="source" position={Position.Bottom} className="!bg-primary" />
    </Card>
  );
};

export default HomeNode;
