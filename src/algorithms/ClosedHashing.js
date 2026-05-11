export class ClosedHashing {
  constructor(size = 7, type = 'linear') {
    this.size = size;
    this.type = type; // 'linear' or 'quadratic'
    this.table = Array(size).fill(null);
    this.steps = [];
  }

  hash(val) {
    return val % this.size;
  }

  getSnapshot() {
    return [...this.table];
  }

  recordStep(action, message, details = {}) {
    this.steps.push({
      action,
      message,
      table: this.getSnapshot(),
      ...details
    });
  }

  getProbeIndex(startIndex, i) {
    if (this.type === 'linear') {
      return (startIndex + i) % this.size;
    } else {
      return (startIndex + i * i) % this.size;
    }
  }

  insert(val) {
    this.steps = [];
    const startIndex = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${startIndex}`, { 
      activeValue: val,
      startIndex
    });

    let i = 0;
    while (i < this.size) {
      const index = this.getProbeIndex(startIndex, i);
      
      const probeMsg = i === 0 ? `Checking slot ${index}` : `${this.type === 'linear' ? 'Linear' : 'Quadratic'} probe step ${i}. Checking slot ${index}`;
      
      this.recordStep(i === 0 ? 'CHECK_SLOT' : 'PROBE', probeMsg, {
        activeSlot: index,
        probeStep: i
      });

      if (this.table[index] === val) {
        this.recordStep('DUPLICATE_FOUND', `Value ${val} already exists at slot ${index}.`, {
          activeSlot: index
        });
        return this.steps;
      }

      if (this.table[index] === null || this.table[index] === 'DELETED') {
        this.table[index] = val;
        this.recordStep('INSERT', `Inserted ${val} at slot ${index}.`, {
          activeSlot: index
        });
        return this.steps;
      }

      this.recordStep('COLLISION_DETECTED', `Slot ${index} is occupied by ${this.table[index]}. Collision occurred.`, {
        activeSlot: index,
        collision: true
      });

      i++;
    }

    this.recordStep('TABLE_FULL', `Hash table is full or cannot find a slot. Could not insert ${val}.`, {});
    return this.steps;
  }

  search(val) {
    this.steps = [];
    const startIndex = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${startIndex}`, { 
      activeValue: val,
      startIndex
    });

    let i = 0;
    while (i < this.size) {
      const index = this.getProbeIndex(startIndex, i);
      
      this.recordStep(i === 0 ? 'CHECK_SLOT' : 'PROBE', `Checking slot ${index} for value ${val}`, {
        activeSlot: index,
        probeStep: i
      });

      if (this.table[index] === val) {
        this.recordStep('FOUND', `Value ${val} found at slot ${index}.`, {
          activeSlot: index,
          found: true
        });
        return this.steps;
      }

      if (this.table[index] === null) {
        this.recordStep('NOT_FOUND', `Encountered empty slot at ${index}. Value ${val} does not exist.`, {
          activeSlot: index
        });
        return this.steps;
      }

      this.recordStep('CONTINUE_PROBE', `Slot ${index} contains ${this.table[index] === 'DELETED' ? 'a deleted marker' : this.table[index]}. Continuing search.`, {
        activeSlot: index
      });

      i++;
    }

    this.recordStep('NOT_FOUND', `Checked all possible slots. Value ${val} not found.`, {});
    return this.steps;
  }

  delete(val) {
    this.steps = [];
    const startIndex = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${startIndex}`, { 
      activeValue: val,
      startIndex
    });

    let i = 0;
    while (i < this.size) {
      const index = this.getProbeIndex(startIndex, i);
      
      this.recordStep(i === 0 ? 'CHECK_SLOT' : 'PROBE', `Checking slot ${index} for value ${val}`, {
        activeSlot: index,
        probeStep: i
      });

      if (this.table[index] === val) {
        this.table[index] = 'DELETED';
        this.recordStep('DELETE', `Deleted value ${val} from slot ${index}. Marked as DELETED (Tombstone).`, {
          activeSlot: index
        });
        return this.steps;
      }

      if (this.table[index] === null) {
        this.recordStep('NOT_FOUND', `Encountered empty slot at ${index}. Value ${val} not found to delete.`, {
          activeSlot: index
        });
        return this.steps;
      }

      i++;
    }

    this.recordStep('NOT_FOUND', `Checked all possible slots. Value ${val} not found.`, {});
    return this.steps;
  }
}
