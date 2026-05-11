export class AVLNode {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
    this.height = 1;
    this.id = Math.random().toString(36).substr(2, 9);
  }

  getBalance() {
    const leftHeight = this.left ? this.left.height : 0;
    const rightHeight = this.right ? this.right.height : 0;
    return leftHeight - rightHeight;
  }

  updateHeight() {
    const leftHeight = this.left ? this.left.height : 0;
    const rightHeight = this.right ? this.right.height : 0;
    this.height = Math.max(leftHeight, rightHeight) + 1;
  }
}

export class AVLTree {
  constructor() {
    this.root = null;
  }

  _addStep(steps, action, nodeId, message, extra = {}) {
    steps.push({
      action,
      nodeId,
      message,
      treeState: this.clone(this.root),
      ...extra
    });
  }

  clone(node) {
    if (!node) return null;
    const newNode = new AVLNode(node.value);
    newNode.id = node.id;
    newNode.height = node.height;
    newNode.left = this.clone(node.left);
    newNode.right = this.clone(node.right);
    return newNode;
  }

  insert(value) {
    const steps = [];
    
    const insertNode = (node, v, parent = null, side = null) => {
      if (!node) {
        const newNode = new AVLNode(v);
        if (parent && side) {
          parent[side] = newNode;
        } else {
          this.root = newNode;
        }
        this._addStep(steps, 'INSERT_NODE', newNode.id, `Created and inserted new node ${v}.`);
        return newNode;
      }

      this._addStep(steps, 'COMPARE', node.id, `Comparing ${v} with ${node.value}...`);

      if (v < node.value) {
        node.left = insertNode(node.left, v, node, 'left');
      } else if (v > node.value) {
        node.right = insertNode(node.right, v, node, 'right');
      } else {
        this._addStep(steps, 'ERROR', node.id, `Value ${v} already exists.`);
        return node;
      }

      node.updateHeight();
      this._addStep(steps, 'UPDATE_HEIGHT', node.id, `Updated height of node ${node.value} to ${node.height}.`);

      const balance = node.getBalance();
      this._addStep(steps, 'CALCULATE_BALANCE', node.id, `Balance factor of ${node.value} is ${balance}.`);

      // Balancing logic
      if (balance > 1 && v < node.left.value) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `LL Imbalance detected at ${node.value}.`);
        return this.rotateRight(node, steps, parent, side);
      }

      if (balance < -1 && v > node.right.value) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `RR Imbalance detected at ${node.value}.`);
        return this.rotateLeft(node, steps, parent, side);
      }

      if (balance > 1 && v > node.left.value) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `LR Imbalance detected at ${node.value}.`);
        node.left = this.rotateLeft(node.left, steps, node, 'left');
        return this.rotateRight(node, steps, parent, side);
      }

      if (balance < -1 && v < node.right.value) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `RL Imbalance detected at ${node.value}.`);
        node.right = this.rotateRight(node.right, steps, node, 'right');
        return this.rotateLeft(node, steps, parent, side);
      }

      return node;
    };

    insertNode(this.root, value);
    this._addStep(steps, 'COMPLETE', null, `Insertion of ${value} complete.`);
    return { root: this.clone(this.root), steps };
  }

  rotateRight(y, steps, parent = null, side = null) {
    this._addStep(steps, 'ROTATE_RIGHT', y.id, `Performing right rotation on ${y.value}.`);
    const x = y.left;
    const T2 = x.right;

    // Perform rotation
    x.right = y;
    y.left = T2;

    // Update parent pointer IMMEDIATELY so clone() works
    if (parent && side) {
      parent[side] = x;
    } else if (this.root === y) {
      this.root = x;
    }

    // Update heights
    y.updateHeight();
    x.updateHeight();

    this._addStep(steps, 'REPOSITION_SUBTREE', x.id, `Rotation complete. Updated heights for ${y.value} and ${x.value}.`);
    return x;
  }

  rotateLeft(x, steps, parent = null, side = null) {
    this._addStep(steps, 'ROTATE_LEFT', x.id, `Performing left rotation on ${x.value}.`);
    const y = x.right;
    const T2 = y.left;

    // Perform rotation
    y.left = x;
    x.right = T2;

    // Update parent pointer IMMEDIATELY so clone() works
    if (parent && side) {
      parent[side] = y;
    } else if (this.root === x) {
      this.root = y;
    }

    // Update heights
    x.updateHeight();
    y.updateHeight();

    this._addStep(steps, 'REPOSITION_SUBTREE', y.id, `Rotation complete. Updated heights for ${x.value} and ${y.value}.`);
    return y;
  }

  remove(value) {
    const steps = [];
    
    const removeNode = (node, v, parent = null, side = null) => {
      if (!node) {
        this._addStep(steps, 'NOT_FOUND', null, `Value ${v} not found.`);
        return node;
      }

      this._addStep(steps, 'COMPARE', node.id, `Searching for ${v}, currently at ${node.value}...`);

      if (v < node.value) {
        node.left = removeNode(node.left, v, node, 'left');
      } else if (v > node.value) {
        node.right = removeNode(node.right, v, node, 'right');
      } else {
        this._addStep(steps, 'FOUND', node.id, `Found ${v} to delete.`);
        
        let replacement = null;
        if (!node.left || !node.right) {
          replacement = node.left ? node.left : node.right;
          if (!replacement) {
            this._addStep(steps, 'DELETE_NODE', node.id, `Deleting leaf node ${v}.`);
            node = null;
          } else {
            this._addStep(steps, 'DELETE_NODE', node.id, `Replacing ${v} with its only child ${replacement.value}.`);
            node = replacement;
          }
        } else {
          const temp = this.getMinValueNode(node.right);
          this._addStep(steps, 'REPLACE', node.id, `Two children case. Replacing ${v} with inorder successor ${temp.value}.`);
          node.value = temp.value;
          node.id = temp.id; 
          node.right = removeNode(node.right, temp.value, node, 'right');
        }
        
        // Update parent immediately after deletion
        if (parent && side) parent[side] = node;
        else this.root = node;
      }

      if (!node) return node;

      node.updateHeight();
      this._addStep(steps, 'UPDATE_HEIGHT', node.id, `Updated height of ${node.value} to ${node.height}.`);

      const balance = node.getBalance();
      this._addStep(steps, 'CALCULATE_BALANCE', node.id, `Balance factor of ${node.value} is ${balance}.`);

      if (balance > 1 && node.left.getBalance() >= 0) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `LL Imbalance detected at ${node.value}.`);
        return this.rotateRight(node, steps, parent, side);
      }

      if (balance > 1 && node.left.getBalance() < 0) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `LR Imbalance detected at ${node.value}.`);
        node.left = this.rotateLeft(node.left, steps, node, 'left');
        return this.rotateRight(node, steps, parent, side);
      }

      if (balance < -1 && node.right.getBalance() <= 0) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `RR Imbalance detected at ${node.value}.`);
        return this.rotateLeft(node, steps, parent, side);
      }

      if (balance < -1 && node.right.getBalance() > 0) {
        this._addStep(steps, 'DETECT_IMBALANCE', node.id, `RL Imbalance detected at ${node.value}.`);
        node.right = this.rotateRight(node.right, steps, node, 'right');
        return this.rotateLeft(node, steps, parent, side);
      }

      return node;
    };

    removeNode(this.root, value);
    this._addStep(steps, 'COMPLETE', null, `Deletion of ${value} complete.`);
    return { root: this.clone(this.root), steps };
  }

  getMinValueNode(node) {
    let current = node;
    while (current.left !== null) current = current.left;
    return current;
  }

  search(value) {
    const steps = [];
    let current = this.root;
    while (current) {
      this._addStep(steps, 'COMPARE', current.id, `Comparing ${value} with ${current.value}...`);
      if (value === current.value) {
        this._addStep(steps, 'FOUND', current.id, `Found ${value}!`);
        return { steps };
      }
      if (value < current.value) current = current.left;
      else current = current.right;
    }
    this._addStep(steps, 'NOT_FOUND', null, `${value} not found.`);
    return { steps };
  }

  inorder() {
    const steps = [];
    const traverse = (node) => {
      if (node) {
        traverse(node.left);
        this._addStep(steps, 'VISIT', node.id, `Visited ${node.value}`);
        traverse(node.right);
      }
    };
    traverse(this.root);
    return { steps };
  }

  preorder() {
    const steps = [];
    const traverse = (node) => {
      if (node) {
        this._addStep(steps, 'VISIT', node.id, `Visited ${node.value}`);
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
      if (node) {
        traverse(node.left);
        traverse(node.right);
        this._addStep(steps, 'VISIT', node.id, `Visited ${node.value}`);
      }
    };
    traverse(this.root);
    return { steps };
  }

  levelOrder() {
    const steps = [];
    if (!this.root) return { steps };
    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      this._addStep(steps, 'VISIT', node.id, `Visited ${node.value}`);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
    return { steps };
  }
}
