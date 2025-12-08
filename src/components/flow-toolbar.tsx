"use client";

import { Save, Loader, FileJson } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

type FlowToolbarProps = {
  onSave: () => void;
  onLoad: () => void;
  onExport: () => void;
};

const FlowToolbar = ({ onSave, onLoad, onExport }: FlowToolbarProps) => {
  const actions = [
    { name: 'Save', icon: Save, handler: onSave },
    { name: 'Load', icon: Loader, handler: onLoad },
    { name: 'Export JSON', icon: FileJson, handler: onExport },
  ];

  return (
    <div className="absolute top-4 right-4 z-10 bg-card p-2 rounded-lg border shadow-md">
      <TooltipProvider>
        <div className="flex items-center gap-2">
          {actions.map(({ name, icon: Icon, handler }) => (
            <Tooltip key={name}>
              <TooltipTrigger asChild>
                <Button variant="ghost" size="icon" onClick={handler} aria-label={name}>
                  <Icon className="h-5 w-5" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                <p>{name}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </div>
      </TooltipProvider>
    </div>
  );
};

export default FlowToolbar;
