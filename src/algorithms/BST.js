export class TreeNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

export class BST {
  constructor() {
    this.root = null;
  }

  insert(value) {
    const steps = [];
    if (!this.root) {
      this.root = new TreeNode(value);
      steps.push({ action: 'INSERT', value, nodeId: this.root.id, message: `Inserted root node ${value}.` });
      return { root: this.clone(this.root), steps };
    }

    let current = this.root;
    while (true) {
      steps.push({ action: 'COMPARE', value: current.value, nodeId: current.id, message: `Comparing ${value} with ${current.value}...` });
      if (value === current.value) {
         steps.push({ action: 'ERROR', message: `Value ${value} already exists in the BST.` });
         break;
      }
      if (value < current.value) {
        if (!current.left) {
          current.left = new TreeNode(value);
          steps.push({ action: 'INSERT', value, nodeId: current.left.id, message: `Inserted ${value} to the left of ${current.value}.` });
          break;
        }
        current = current.left;
      } else {
        if (!current.right) {
          current.right = new TreeNode(value);
          steps.push({ action: 'INSERT', value, nodeId: current.right.id, message: `Inserted ${value} to the right of ${current.value}.` });
          break;
        }
        current = current.right;
      }
    }
    return { root: this.clone(this.root), steps };
  }

  search(value) {
    const steps = [];
    let current = this.root;
    while (current) {
      steps.push({ action: 'COMPARE', value: current.value, nodeId: current.id, message: `Comparing ${value} with ${current.value}...` });
      if (value === current.value) {
        steps.push({ action: 'FOUND', value: current.value, nodeId: current.id, message: `Found ${value}!` });
        return { steps };
      }
      if (value < current.value) {
        current = current.left;
      } else {
        current = current.right;
      }
    }
    steps.push({ action: 'NOT_FOUND', message: `Value ${value} not found in the BST.` });
    return { steps };
  }

  getMinNode(node) {
    let current = node;
    while (current && current.left !== null) {
      current = current.left;
    }
    return current;
  }

  remove(value) {
    const steps = [];
    
    const removeNode = (node, v) => {
      if (!node) {
        return null;
      }

      steps.push({ action: 'COMPARE', value: node.value, nodeId: node.id, message: `Looking for ${v}, currently at ${node.value}...` });

      if (v < node.value) {
        node.left = removeNode(node.left, v);
        return node;
      } else if (v > node.value) {
        node.right = removeNode(node.right, v);
        return node;
      } else {
        steps.push({ action: 'FOUND', value: node.value, nodeId: node.id, message: `Found ${v} to delete.` });
        
        if (!node.left && !node.right) {
          steps.push({ action: 'DELETE', value: node.value, nodeId: node.id, message: `Deleting leaf node ${v}.` });
          return null;
        }
        if (!node.left) {
          steps.push({ action: 'DELETE', value: node.value, nodeId: node.id, message: `Deleting node ${v} with right child.` });
          return node.right;
        }
        if (!node.right) {
          steps.push({ action: 'DELETE', value: node.value, nodeId: node.id, message: `Deleting node ${v} with left child.` });
          return node.left;
        }
        
        const minRight = this.getMinNode(node.right);
        steps.push({ action: 'REPLACE', value: node.value, newValue: minRight.value, nodeId: node.id, message: `Replacing ${v} with inorder successor ${minRight.value}.` });
        
        node.value = minRight.value;
        node.id = minRight.id; 
        
        node.right = removeNode(node.right, minRight.value);
        return node;
      }
    };

    const initialStepsLength = steps.length;
    this.root = removeNode(this.root, value);
    if (steps.length === initialStepsLength || steps[steps.length - 1].action !== 'DELETE') {
        if (!steps.find(s => s.action === 'FOUND')) {
             steps.push({ action: 'NOT_FOUND', message: `Value ${value} to delete not found.` });
        }
    }
    
    return { root: this.clone(this.root), steps };
  }

  clone(node) {
    if (!node) return null;
    const newNode = new TreeNode(node.value);
    newNode.id = node.id;
    newNode.left = this.clone(node.left);
    newNode.right = this.clone(node.right);
    return newNode;
  }

  inorder() {
    const steps = [];
    const traverse = (node) => {
      if (node) {
        traverse(node.left);
        steps.push({ action: 'VISIT', value: node.value, nodeId: node.id, message: `Visited ${node.value}` });
        traverse(node.right);
      }
    };
    traverse(this.root);
    return { steps };
  }

  preorder() {
     const steps = [];
     const traverse = (node) => {
        if(node) {
           steps.push({ action: 'VISIT', value: node.value, nodeId: node.id, message: `Visited ${node.value}` });
           traverse(node.left);
           traverse(node.right);
        }
     };
     traverse(this.root);
     return { steps };
  }

  postorder() {
     const steps = [];
     const traverse = (node) => {
        if(node) {
           traverse(node.left);
           traverse(node.right);
           steps.push({ action: 'VISIT', value: node.value, nodeId: node.id, message: `Visited ${node.value}` });
        }
     };
     traverse(this.root);
     return { steps };
  }
  
  levelOrder() {
     const steps = [];
     if(!this.root) return { steps };
     const queue = [this.root];
     while(queue.length > 0) {
        const node = queue.shift();
        steps.push({ action: 'VISIT', value: node.value, nodeId: node.id, message: `Visited ${node.value}` });
        if(node.left) queue.push(node.left);
        if(node.right) queue.push(node.right);
     }
     return { steps };
  }
}
