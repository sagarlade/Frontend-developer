import type { Node, Edge } from 'reactflow';

export type HomeSection = {
  id: string;
  title: string;
};

export type PageData = {
  label: string;
  level: number;
};

export type HomeNodeData = PageData & {
  sections: HomeSection[];
};

export const initialHomeSections: HomeSection[] = [
  { id: 'hero', title: 'Hero' },
  { id: 'features', title: 'Features' },
  { id: 'testimonials', title: 'Testimonials' },
  { id: 'cta', title: 'CTA' },
  { id: 'footer', title: 'Footer' },
];

export const initialNodes: Node<HomeNodeData | PageData>[] = [
  // Level 1
  {
    id: 'home',
    type: 'home',
    position: { x: 0, y: 0 },
    data: {
      label: 'Home',
      level: 1,
      sections: initialHomeSections,
    },
  },
  // Level 2
  {
    id: 'about',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'About', level: 2 },
  },
  {
    id: 'services',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Services', level: 2 },
  },
  {
    id: 'blog',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Blog', level: 2 },
  },
  {
    id: 'contact',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Contact', level: 2 },
  },
  // Level 3
  {
    id: 'sd1',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Service Detail 1', level: 3 },
  },
  {
    id: 'sd2',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Service Detail 2', level: 3 },
  },
  {
    id: 'bp1',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Blog Post 1', level: 3 },
  },
  {
    id: 'bp2',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Blog Post 2', level: 3 },
  },
  {
    id: 'ap',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Author Page', level: 3 },
  },
  {
    id: 'li',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Location Info', level: 3 },
  },
  {
    id: 'sp',
    type: 'page',
    position: { x: 0, y: 0 },
    data: { label: 'Support Page', level: 3 },
  },
];

export const initialEdges: Edge[] = [
  { id: 'e-home-about', source: 'home', target: 'about', animated: true },
  { id: 'e-home-services', source: 'home', target: 'services', animated: true },
  { id: 'e-home-blog', source: 'home', target: 'blog', animated: true },
  { id: 'e-home-contact', source: 'home', target: 'contact', animated: true },
  { id: 'e-services-sd1', source: 'services', target: 'sd1', animated: true },
  { id: 'e-services-sd2', source: 'services', target: 'sd2', animated: true },
  { id: 'e-blog-bp1', source: 'blog', target: 'bp1', animated: true },
  { id: 'e-blog-bp2', source: 'blog', target: 'bp2', animated: true },
  { id: 'e-blog-ap', source: 'blog', target: 'ap', animated: true },
  { id: 'e-contact-li', source: 'contact', target: 'li', animated: true },
  { id: 'e-contact-sp', source: 'contact', target: 'sp', animated: true },
];
