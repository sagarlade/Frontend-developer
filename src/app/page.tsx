"use client";

import HierarchyEditor from "@/components/hierarchy-editor";
import { ReactFlowProvider } from "reactflow";
import "reactflow/dist/style.css";

export default function Home() {
  return (
    <main className="w-screen h-screen bg-background font-body">
      <h1 className="sr-only">HierarchyFlow - Visual Page Hierarchy Editor</h1>
      <ReactFlowProvider>
        <HierarchyEditor />
      </ReactFlowProvider>
    </main>
  );
}
