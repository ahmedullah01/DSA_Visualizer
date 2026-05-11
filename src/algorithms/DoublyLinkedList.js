export class DListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.prev = null;
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

export class DoublyLinkedList {
  constructor() {
    this.head = null;
  }

  _addStep(steps, action, nodeId, message, floatingNode = null) {
    steps.push({
      action,
      nodeId,
      message,
      listState: this.clone(this.head),
      floatingNode: floatingNode ? this.cloneNode(floatingNode) : null
    });
  }

  cloneNode(node) {
    if (!node) return null;
    const n = new DListNode(node.value);
    n.id = node.id;
    return n;
  }

  clone(node, prevNode = null) {
    if (!node) return null;
    const newNode = new DListNode(node.value);
    newNode.id = node.id;
    newNode.prev = prevNode;
    newNode.next = this.clone(node.next, newNode);
    return newNode;
  }

  insertHead(value) {
    const steps = [];
    const newNode = new DListNode(value);
    
    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (!this.head) {
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `List is empty. Set head to new node.`);
    } else {
      newNode.next = this.head;
      this._addStep(steps, 'LINK', newNode.id, `Pointed new node's next to current head.`, newNode);
      this.head.prev = newNode;
      this._addStep(steps, 'LINK', this.head.id, `Pointed current head's prev to new node.`, newNode);
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `Updated head pointer to new node.`);
    }
    
    return { head: this.clone(this.head), steps };
  }

  insertTail(value) {
    const steps = [];
    const newNode = new DListNode(value);

    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (!this.head) {
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `List is empty. Set head to new node.`);
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    this._addStep(steps, 'TRAVERSE', current.id, `Starting from head...`, newNode);

    while (current.next !== null) {
      this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`, newNode);
      current = current.next;
    }
    
    this._addStep(steps, 'TRAVERSE', current.id, `Found tail node.`, newNode);
    current.next = newNode;
    this._addStep(steps, 'LINK', current.id, `Pointed tail's next to new node.`, newNode);
    newNode.prev = current;
    this._addStep(steps, 'LINK', newNode.id, `Pointed new node's prev to tail.`);

    return { head: this.clone(this.head), steps };
  }

  insertAt(index, value) {
    const steps = [];
    const newNode = new DListNode(value);

    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (index === 0) {
      newNode.next = this.head;
      this._addStep(steps, 'LINK', newNode.id, `Pointed new node's next to current head.`, newNode);
      if (this.head) {
        this.head.prev = newNode;
        this._addStep(steps, 'LINK', this.head.id, `Pointed current head's prev to new node.`, newNode);
      }
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `Updated head pointer to new node.`);
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    let currIndex = 0;
    this._addStep(steps, 'TRAVERSE', current ? current.id : null, `Starting traversal...`, newNode);

    while (current !== null && currIndex < index - 1) {
      this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node (Index: ${currIndex})...`, newNode);
      current = current.next;
      currIndex++;
    }

    if (!current) {
      this._addStep(steps, 'ERROR', null, `Index out of bounds!`, newNode);
      return { head: this.clone(this.head), steps };
    }

    this._addStep(steps, 'TRAVERSE', current.id, `Found insertion point after index ${currIndex}.`, newNode);
    
    newNode.next = current.next;
    this._addStep(steps, 'LINK', newNode.id, `Pointed new node's next to target's next.`, newNode);
    
    newNode.prev = current;
    this._addStep(steps, 'LINK', newNode.id, `Pointed new node's prev to target.`, newNode);

    if (current.next) {
      current.next.prev = newNode;
      this._addStep(steps, 'LINK', current.next.id, `Pointed target's next.prev to new node.`, newNode);
    }

    current.next = newNode;
    this._addStep(steps, 'LINK', current.id, `Linked previous node's next to new node.`);

    return { head: this.clone(this.head), steps };
  }

  delete(value) {
    const steps = [];
    
    if (!this.head) {
      this._addStep(steps, 'ERROR', null, `List is empty. Cannot delete ${value}.`);
      return { head: this.clone(this.head), steps };
    }

    this._addStep(steps, 'COMPARE', this.head.id, `Checking head node...`);
    
    if (this.head.value === value) {
      this._addStep(steps, 'FOUND', this.head.id, `Found ${value} at head. Preparing to delete...`);
      const oldHeadId = this.head.id;
      
      this.head = this.head.next;
      if (this.head) {
         this.head.prev = null;
      }
      
      this._addStep(steps, 'DELETE', oldHeadId, `Deleted head. Updated head pointer.`);
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    while (current !== null) {
      this._addStep(steps, 'COMPARE', current.id, `Checking node...`);
      if (current.value === value) {
        this._addStep(steps, 'FOUND', current.id, `Found ${value}. Preparing to delete...`);
        const targetId = current.id;
        
        // Atomically unlink
        if (current.prev) {
          current.prev.next = current.next;
        }
        if (current.next) {
          current.next.prev = current.prev;
        }
        
        this._addStep(steps, 'DELETE', targetId, `Node unlinked. Recomputing layout...`);
        return { head: this.clone(this.head), steps };
      }
      current = current.next;
      if (current) this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`);
    }

    this._addStep(steps, 'NOT_FOUND', null, `Value ${value} not found in the list.`);
    return { head: this.clone(this.head), steps };
  }

  search(value) {
    const steps = [];
    
    if (!this.head) {
      this._addStep(steps, 'ERROR', null, `List is empty.`);
      return { steps };
    }

    let current = this.head;
    while (current !== null) {
      this._addStep(steps, 'COMPARE', current.id, `Comparing ${value} with ${current.value}...`);
      if (current.value === value) {
        this._addStep(steps, 'FOUND', current.id, `Found ${value}!`);
        return { steps };
      }
      current = current.next;
      if (current) {
        this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`);
      }
    }

    this._addStep(steps, 'NOT_FOUND', null, `Value ${value} not found.`);
    return { steps };
  }
}
