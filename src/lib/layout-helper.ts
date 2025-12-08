import dagre from 'dagre';
import { Node, Edge } from 'reactflow';
import { HomeNodeData, PageData } from './initial-data';

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const NODE_WIDTH_PAGE = 180;
const NODE_HEIGHT_PAGE = 60;
const NODE_WIDTH_HOME = 260;
const NODE_HEIGHT_HOME = 400;

export const getLayoutedElements = (
  nodes: Node<HomeNodeData | PageData>[],
  edges: Edge[],
  direction = 'TB'
) => {
  dagreGraph.setGraph({ rankdir: direction, nodesep: 100, ranksep: 100 });

  nodes.forEach((node) => {
    const isHome = node.type === 'home';
    dagreGraph.setNode(node.id, {
      width: isHome ? NODE_WIDTH_HOME : NODE_WIDTH_PAGE,
      height: isHome ? NODE_HEIGHT_HOME : NODE_HEIGHT_PAGE,
    });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    const isHome = node.type === 'home';
    node.targetPosition = 'top';
    node.sourcePosition = 'bottom';
    
    node.position = {
      x: nodeWithPosition.x - (isHome ? NODE_WIDTH_HOME : NODE_WIDTH_PAGE) / 2,
      y: nodeWithPosition.y - (isHome ? NODE_HEIGHT_HOME : NODE_HEIGHT_PAGE) / 2,
    };

    return node;
  });

  return { nodes: layoutedNodes, edges };
};
