export const calculateTreeLayout = (root) => {
  if (!root) return { nodes: [], edges: [], width: 0, height: 0 };

  const HORIZONTAL_SPACING = 70;
  const VERTICAL_SPACING = 90;
  const NODE_RADIUS = 24;

  const nodes = [];
  const edges = [];
  
  // Pass 1: Inorder traversal to assign xIndex map without mutating the node
  let currentXIndex = 0;
  const xIndices = {};
  
  const assignIndices = (node) => {
    if (!node) return;
    assignIndices(node.left);
    xIndices[node.id] = currentXIndex++;
    assignIndices(node.right);
  };
  assignIndices(root);

  // Pass 2: Preorder traversal to compute exact coordinates and edges
  const traverse = (node, depth) => {
    if (!node) return null;

    const visualNode = {
      id: node.id,
      value: node.value,
      x: xIndices[node.id] * HORIZONTAL_SPACING,
      y: depth * VERTICAL_SPACING,
      level: depth
    };
    nodes.push(visualNode);

    if (node.left) {
      edges.push({
        id: `${node.id}-${node.left.id}`,
        fromId: node.id,
        toId: node.left.id,
        startX: visualNode.x,
        startY: visualNode.y + NODE_RADIUS,
        endX: xIndices[node.left.id] * HORIZONTAL_SPACING,
        endY: (depth + 1) * VERTICAL_SPACING - NODE_RADIUS
      });
      traverse(node.left, depth + 1);
    }

    if (node.right) {
      edges.push({
        id: `${node.id}-${node.right.id}`,
        fromId: node.id,
        toId: node.right.id,
        startX: visualNode.x,
        startY: visualNode.y + NODE_RADIUS,
        endX: xIndices[node.right.id] * HORIZONTAL_SPACING,
        endY: (depth + 1) * VERTICAL_SPACING - NODE_RADIUS
      });
      traverse(node.right, depth + 1);
    }
  };

  traverse(root, 0);

  // Determine tree dimensions
  const totalWidth = currentXIndex > 0 ? (currentXIndex - 1) * HORIZONTAL_SPACING : 0;
  const maxDepth = nodes.reduce((max, n) => Math.max(max, n.level), 0);
  const totalHeight = maxDepth * VERTICAL_SPACING;

  // Add some padding to dimensions to give breathing room on all sides
  const PADDING = 100;

  nodes.forEach(n => {
    n.x += PADDING;
    n.y += PADDING;
  });
  
  edges.forEach(e => {
    e.startX += PADDING;
    e.startY += PADDING;
    e.endX += PADDING;
    e.endY += PADDING;
  });

  return { 
    nodes, 
    edges, 
    width: totalWidth + PADDING * 2, 
    height: totalHeight + PADDING * 2 
  };
};
