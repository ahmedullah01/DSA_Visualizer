export class ListNode {
  constructor(value) {
    this.value = value;
    this.next = null;
    this.id = Math.random().toString(36).substr(2, 9);
  }
}

export class SinglyLinkedList {
  constructor() {
    this.head = null;
  }

  // Helper to push a step with current exact visual state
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
    const n = new ListNode(node.value);
    n.id = node.id;
    return n;
  }

  clone(node) {
    if (!node) return null;
    const newNode = new ListNode(node.value);
    newNode.id = node.id;
    newNode.next = this.clone(node.next);
    return newNode;
  }

  insertHead(value) {
    const steps = [];
    const newNode = new ListNode(value);
    
    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (!this.head) {
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `List is empty. Set head to new node.`);
    } else {
      newNode.next = this.head;
      this._addStep(steps, 'LINK', newNode.id, `Pointed new node to current head.`, newNode);
      this.head = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `Updated head pointer to new node.`);
    }
    
    return { head: this.clone(this.head), steps };
  }

  insertTail(value) {
    const steps = [];
    const newNode = new ListNode(value);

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
    this._addStep(steps, 'LINK', current.id, `Pointed tail to new node.`);

    return { head: this.clone(this.head), steps };
  }

  insertAt(index, value) {
    const steps = [];
    const newNode = new ListNode(value);

    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (index === 0) {
      newNode.next = this.head;
      this._addStep(steps, 'LINK', newNode.id, `Pointed new node to current head.`, newNode);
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
    this._addStep(steps, 'LINK', newNode.id, `Pointed new node to next node in list.`, newNode);
    current.next = newNode;
    this._addStep(steps, 'LINK', current.id, `Linked previous node to new node.`);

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
      this._addStep(steps, 'FOUND', this.head.id, `Found ${value} at head.`);
      const oldHeadId = this.head.id;
      this.head = this.head.next;
      this._addStep(steps, 'DELETE', oldHeadId, `Deleted head. Updated head pointer.`);
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    while (current.next !== null) {
      this._addStep(steps, 'COMPARE', current.next.id, `Checking next node for ${value}...`);
      if (current.next.value === value) {
        this._addStep(steps, 'FOUND', current.next.id, `Found ${value}.`);
        const targetId = current.next.id;
        current.next = current.next.next;
        this._addStep(steps, 'DELETE', targetId, `Bypassed node to delete it.`);
        return { head: this.clone(this.head), steps };
      }
      current = current.next;
      this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`);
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
