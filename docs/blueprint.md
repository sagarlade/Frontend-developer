# **App Name**: HierarchyFlow

## Core Features:

- Visual Hierarchy Display: Render a 3-level page hierarchy using React Flow and Dagre for automatic layout.
- Home Page Section Reordering: Enable drag-and-drop reordering of sections (Hero, Features, Testimonials, CTA, Footer) within the Home Page node using DndKit.
- Persistence: Save the entire structure (pages and Home section order) to localStorage.
- Loading Functionality: Load the saved structure from localStorage.
- JSON Export: Export the entire structure as a JSON file for download or display in a panel.

## Style Guidelines:

- Primary color: Soft lavender (#E6E6FA) to bring a light, modern feel
- Background color: Off-white (#FAFAFA) provides a clean, neutral backdrop.
- Accent color: Muted blue (#B0C4DE) for interactive elements.
- Body and headline font: 'Inter', a grotesque-style sans-serif for a modern, machined look, suitable for headlines or body text
- Use simple, line-based icons to represent page types and actions.
- Maintain a clean and intuitive layout that leverages React Flow and Dagre effectively to represent hierarchy.
- Incorporate subtle transitions and animations when reordering Home Page sections or expanding/collapsing nodes.