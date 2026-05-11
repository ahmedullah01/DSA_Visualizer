import { ListNode } from './SinglyLinkedList';

export class CircularLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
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
    const n = new ListNode(node.value);
    n.id = node.id;
    return n;
  }

  clone(node) {
    if (!node) return null;
    const nodeMap = new Map();
    let current = node;
    
    // First pass: create all nodes
    do {
      const newNode = new ListNode(current.value);
      newNode.id = current.id;
      nodeMap.set(current, newNode);
      current = current.next;
    } while (current && current !== node);
    
    // Second pass: link them
    current = node;
    do {
      const clonedNode = nodeMap.get(current);
      clonedNode.next = nodeMap.get(current.next);
      current = current.next;
    } while (current && current !== node);

    return nodeMap.get(node);
  }

  insertHead(value) {
    const steps = [];
    const newNode = new ListNode(value);
    
    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (!this.head) {
      this.head = newNode;
      newNode.next = this.head;
      this.tail = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `List is empty. Set head to new node and linked to itself.`);
    } else {
      newNode.next = this.head;
      this._addStep(steps, 'LINK', newNode.id, `Pointed new node to current head.`, newNode);
      
      this.tail.next = newNode;
      this._addStep(steps, 'LINK', this.tail.id, `Pointed tail back to new node (maintaining circularity).`, newNode);
      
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
      newNode.next = this.head;
      this.tail = newNode;
      this._addStep(steps, 'INSERT_HEAD', newNode.id, `List is empty. Set head to new node and linked to itself.`);
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    this._addStep(steps, 'TRAVERSE', current.id, `Starting from head...`, newNode);

    while (current.next !== this.head) {
      this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`, newNode);
      current = current.next;
    }
    
    this._addStep(steps, 'TRAVERSE', current.id, `Found tail node.`, newNode);
    
    current.next = newNode;
    this._addStep(steps, 'LINK', current.id, `Pointed current tail to new node.`, newNode);
    
    newNode.next = this.head;
    this._addStep(steps, 'LINK', newNode.id, `Pointed new tail back to head (maintaining circularity).`);
    
    this.tail = newNode;
    return { head: this.clone(this.head), steps };
  }

  insertAt(index, value) {
    const steps = [];
    const newNode = new ListNode(value);

    this._addStep(steps, 'CREATE', newNode.id, `Created new node with value ${value}.`, newNode);

    if (index === 0) {
      if (!this.head) {
        this.head = newNode;
        newNode.next = this.head;
        this.tail = newNode;
        this._addStep(steps, 'INSERT_HEAD', newNode.id, `List empty. New node points to itself.`);
      } else {
        newNode.next = this.head;
        this._addStep(steps, 'LINK', newNode.id, `Pointed new node to current head.`, newNode);
        this.tail.next = newNode;
        this._addStep(steps, 'LINK', this.tail.id, `Pointed tail to new node.`, newNode);
        this.head = newNode;
        this._addStep(steps, 'INSERT_HEAD', newNode.id, `Updated head pointer to new node.`);
      }
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    let currIndex = 0;
    this._addStep(steps, 'TRAVERSE', current ? current.id : null, `Starting traversal...`, newNode);

    while (current !== null && currIndex < index - 1) {
      this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node (Index: ${currIndex})...`, newNode);
      current = current.next;
      currIndex++;
      if (current === this.head) {
        this._addStep(steps, 'ERROR', null, `Index out of bounds!`, newNode);
        return { head: this.clone(this.head), steps };
      }
    }

    if (!current) {
      this._addStep(steps, 'ERROR', null, `Index out of bounds!`, newNode);
      return { head: this.clone(this.head), steps };
    }

    this._addStep(steps, 'TRAVERSE', current.id, `Found insertion point after index ${currIndex}.`, newNode);
    
    newNode.next = current.next;
    this._addStep(steps, 'LINK', newNode.id, `Pointed new node to target's next.`, newNode);
    
    current.next = newNode;
    this._addStep(steps, 'LINK', current.id, `Linked target to new node.`);

    if (current === this.tail) {
      this.tail = newNode;
    }

    return { head: this.clone(this.head), steps };
  }

  delete(value) {
    const steps = [];
    
    if (!this.head) {
      this._addStep(steps, 'ERROR', null, `List is empty. Cannot delete ${value}.`);
      return { head: this.clone(this.head), steps };
    }

    this._addStep(steps, 'COMPARE', this.head.id, `Checking head node...`);
    
    // Deleting head
    if (this.head.value === value) {
      this._addStep(steps, 'FOUND', this.head.id, `Found ${value} at head.`);
      const oldHeadId = this.head.id;
      
      if (this.head === this.head.next) {
        // Only one node
        this.head = null;
        this.tail = null;
        this._addStep(steps, 'DELETE', oldHeadId, `Deleted head. List is now empty.`);
      } else {
        this.head = this.head.next;
        this.tail.next = this.head;
        this._addStep(steps, 'LINK', this.tail.id, `Pointed tail to new head.`);
        this._addStep(steps, 'DELETE', oldHeadId, `Deleted old head.`);
      }
      return { head: this.clone(this.head), steps };
    }

    let current = this.head;
    while (current.next !== this.head) {
      this._addStep(steps, 'COMPARE', current.next.id, `Checking next node for ${value}...`);
      if (current.next.value === value) {
        this._addStep(steps, 'FOUND', current.next.id, `Found ${value}.`);
        const targetId = current.next.id;
        
        if (current.next === this.tail) {
          this.tail = current;
        }
        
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
    do {
      this._addStep(steps, 'COMPARE', current.id, `Comparing ${value} with ${current.value}...`);
      if (current.value === value) {
        this._addStep(steps, 'FOUND', current.id, `Found ${value}!`);
        return { steps };
      }
      current = current.next;
      if (current !== this.head) {
        this._addStep(steps, 'TRAVERSE', current.id, `Moving to next node...`);
      }
    } while (current !== this.head);

    this._addStep(steps, 'NOT_FOUND', null, `Value ${value} not found.`);
    return { steps };
  }
}
