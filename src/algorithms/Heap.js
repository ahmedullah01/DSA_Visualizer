export class Heap {
  constructor(type = 'min') {
    this.heap = [];
    this.type = type; // 'min' or 'max'
  }

  compare(a, b) {
    if (this.type === 'min') {
      return a < b;
    } else {
      return a > b;
    }
  }

  getParentIndex(i) { return Math.floor((i - 1) / 2); }
  getLeftChildIndex(i) { return 2 * i + 1; }
  getRightChildIndex(i) { return 2 * i + 2; }

  insert(value) {
    const steps = [];
    const nodeId = Math.random().toString(36).substr(2, 9);
    
    this.heap.push({ value, id: nodeId });
    let index = this.heap.length - 1;
    
    steps.push({
      action: 'INSERT_NODE',
      index,
      nodeId,
      value,
      message: `Inserted ${value} at index ${index} (last position).`
    });

    this.heapifyUp(index, steps);
    
    return { heap: [...this.heap], steps };
  }

  heapifyUp(index, steps) {
    while (index > 0) {
      let parentIndex = this.getParentIndex(index);
      const currentValue = this.heap[index].value;
      const parentValue = this.heap[parentIndex].value;

      steps.push({
        action: 'COMPARE',
        index,
        parentIndex,
        nodeId: this.heap[index].id,
        parentNodeId: this.heap[parentIndex].id,
        message: `Comparing ${currentValue} with parent ${parentValue}.`
      });

      if (this.compare(currentValue, parentValue)) {
        steps.push({
          action: 'SWAP',
          index,
          parentIndex,
          nodeId: this.heap[index].id,
          parentNodeId: this.heap[parentIndex].id,
          message: `Swapping ${currentValue} with ${parentValue} to maintain ${this.type} heap property.`
        });

        [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];
        index = parentIndex;
      } else {
        steps.push({
          action: 'FINISH',
          message: `${this.type.toUpperCase()} heap property satisfied.`
        });
        break;
      }
    }
  }

  extractRoot() {
    const steps = [];
    if (this.heap.length === 0) return { heap: [], steps };

    const rootValue = this.heap[0].value;
    const rootId = this.heap[0].id;

    steps.push({
      action: 'REMOVE_ROOT',
      nodeId: rootId,
      value: rootValue,
      message: `Extracting ${this.type === 'min' ? 'Min' : 'Max'} value: ${rootValue}.`
    });

    if (this.heap.length === 1) {
      this.heap.pop();
      return { heap: [], steps };
    }

    const lastNode = this.heap.pop();
    this.heap[0] = lastNode;

    steps.push({
      action: 'REPOSITION',
      nodeId: lastNode.id,
      value: lastNode.value,
      index: 0,
      message: `Moved last node ${lastNode.value} to root position.`
    });

    this.heapifyDown(0, steps);

    return { heap: [...this.heap], steps };
  }

  heapifyDown(index, steps) {
    while (true) {
      let left = this.getLeftChildIndex(index);
      let right = this.getRightChildIndex(index);
      let target = index;

      if (left < this.heap.length) {
        steps.push({
          action: 'COMPARE',
          index,
          childIndex: left,
          nodeId: this.heap[index].id,
          childNodeId: this.heap[left].id,
          message: `Comparing parent ${this.heap[index].value} with left child ${this.heap[left].value}.`
        });

        if (this.compare(this.heap[left].value, this.heap[target].value)) {
          target = left;
        }
      }

      if (right < this.heap.length) {
        steps.push({
          action: 'COMPARE',
          index,
          childIndex: right,
          nodeId: this.heap[index].id,
          childNodeId: this.heap[right].id,
          message: `Comparing current ${this.heap[target].value} with right child ${this.heap[right].value}.`
        });

        if (this.compare(this.heap[right].value, this.heap[target].value)) {
          target = right;
        }
      }

      if (target !== index) {
        steps.push({
          action: 'SWAP',
          index,
          targetIndex: target,
          nodeId: this.heap[index].id,
          targetNodeId: this.heap[target].id,
          message: `Swapping ${this.heap[index].value} with ${this.heap[target].value}.`
        });

        [this.heap[index], this.heap[target]] = [this.heap[target], this.heap[index]];
        index = target;
      } else {
        steps.push({
          action: 'FINISH',
          message: `${this.type.toUpperCase()} heap property satisfied.`
        });
        break;
      }
    }
  }

  buildHeap(values) {
    const steps = [];
    this.heap = values.map(v => ({ value: v, id: Math.random().toString(36).substr(2, 9) }));
    
    steps.push({
      action: 'BUILD_START',
      message: `Building ${this.type} heap from initial array.`
    });

    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i, steps);
    }

    return { heap: [...this.heap], steps };
  }

  search(value) {
    const steps = [];
    for (let i = 0; i < this.heap.length; i++) {
      steps.push({
        action: 'COMPARE',
        index: i,
        nodeId: this.heap[i].id,
        message: `Checking node at index ${i}...`
      });
      if (this.heap[i].value === value) {
        steps.push({
          action: 'FOUND',
          index: i,
          nodeId: this.heap[i].id,
          message: `Found value ${value} at index ${i}!`
        });
        return { steps };
      }
    }
    steps.push({
      action: 'NOT_FOUND',
      message: `Value ${value} not found in the heap.`
    });
    return { steps };
  }
}
