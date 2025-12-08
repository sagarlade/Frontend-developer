"use client";

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import ReactFlow, {
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  BackgroundVariant,
} from 'reactflow';
import { useToast } from "@/hooks/use-toast";
import { initialNodes, initialEdges, HomeNodeData, PageData } from '@/lib/initial-data';
import { getLayoutedElements } from '@/lib/layout-helper';
import HomeNode from '@/components/custom-nodes/home-node';
import PageNode from '@/components/custom-nodes/page-node';
import FlowToolbar from '@/components/flow-toolbar';
import JsonExportDialog from './json-export-dialog';

const HierarchyEditor = () => {
  const { toast } = useToast();
  const nodeTypes = useMemo(() => ({ home: HomeNode, page: PageNode }), []);
  
  const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
    initialNodes,
    initialEdges
  );

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);
  const [jsonExportData, setJsonExportData] = useState<string | null>(null);

  const getFlowData = useCallback(() => {
    const homeNode = nodes.find(n => n.id === 'home');
    if (!homeNode) return null;

    return {
      nodes: nodes.map(n => ({ id: n.id, type: n.type, position: n.position, data: n.data })),
      edges: edges,
      homeSections: (homeNode.data as HomeNodeData).sections
    }
  }, [nodes, edges]);

  const handleSave = useCallback(() => {
    try {
      const dataToSave = getFlowData();
      if (!dataToSave) throw new Error("Could not find home node to save.");

      localStorage.setItem('hierarchy-flow-data', JSON.stringify(dataToSave, null, 2));
      toast({
        title: "Structure Saved",
        description: "Your page hierarchy has been saved to local storage.",
      });
    } catch (error) {
      console.error("Failed to save:", error);
      toast({
        variant: "destructive",
        title: "Save Failed",
        description: "There was an error saving your data.",
      });
    }
  }, [getFlowData, toast]);

  const handleLoad = useCallback(() => {
    try {
      const savedData = localStorage.getItem('hierarchy-flow-data');
      if (savedData) {
        const parsedData = JSON.parse(savedData);
        
        const homeNodeData = parsedData.nodes.find((n: {id: string}) => n.id === 'home');
        if (homeNodeData) {
          homeNodeData.data.sections = parsedData.homeSections;
        }
        
        const { nodes: reLayoutedNodes, edges: reLayoutedEdges } = getLayoutedElements(
          parsedData.nodes,
          parsedData.edges
        );
        
        setNodes(reLayoutedNodes);
        setEdges(reLayoutedEdges);
        
        toast({
          title: "Structure Loaded",
          description: "Your page hierarchy has been loaded from local storage.",
        });
      } else {
        toast({
          variant: "destructive",
          title: "Load Failed",
          description: "No saved data found in local storage.",
        });
      }
    } catch (error) {
      console.error("Failed to load:", error);
      toast({
        variant: "destructive",
        title: "Load Failed",
        description: "There was an error loading your data. It might be corrupted.",
      });
    }
  }, [setNodes, setEdges, toast]);

  const handleExport = useCallback(() => {
    const dataToExport = getFlowData();
    if (dataToExport) {
        setJsonExportData(JSON.stringify(dataToExport, null, 2));
    } else {
         toast({
            variant: "destructive",
            title: "Export Failed",
            description: "Could not prepare data for export.",
        });
    }
  }, [getFlowData, toast]);


  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        proOptions={{ hideAttribution: true }}
        className="bg-background"
      >
        <Background variant={BackgroundVariant.Dots} gap={24} size={1} />
        <Controls />
      </ReactFlow>
      <FlowToolbar onSave={handleSave} onLoad={handleLoad} onExport={handleExport} />
      <JsonExportDialog 
        jsonData={jsonExportData}
        open={!!jsonExportData}
        onOpenChange={(isOpen) => !isOpen && setJsonExportData(null)}
      />
    </div>
  );
};

export default HierarchyEditor;
