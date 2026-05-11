export class OpenHashing {
  constructor(size = 7) {
    this.size = size;
    // table is an array of arrays (chains)
    this.table = Array.from({ length: size }, () => []);
    this.steps = [];
  }

  hash(val) {
    return val % this.size;
  }

  getSnapshot() {
    return this.table.map(chain => [...chain]);
  }

  recordStep(action, message, details = {}) {
    this.steps.push({
      action,
      message,
      table: this.getSnapshot(),
      ...details
    });
  }

  insert(val) {
    this.steps = [];
    const index = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${index}`, { 
      activeBucket: index, 
      activeValue: val 
    });

    const chain = this.table[index];
    
    if (chain.length > 0) {
      this.recordStep('COLLISION_DETECTED', `Collision detected at bucket ${index}. Traversing chain.`, {
        activeBucket: index,
        collision: true,
        highlightChain: true
      });
    }

    for (let i = 0; i < chain.length; i++) {
      this.recordStep('TRAVERSE_CHAIN', `Checking node with value ${chain[i]}`, {
        activeBucket: index,
        activeChainIndex: i,
        traversing: true
      });
      if (chain[i] === val) {
        this.recordStep('DUPLICATE_FOUND', `Value ${val} already exists in the hash table.`, {
          activeBucket: index,
          activeChainIndex: i,
          found: true
        });
        return this.steps;
      }
    }

    // Prepare for insertion
    this.recordStep('PREPARE_INSERT', `Value ${val} will be added at the end of the chain.`, {
      activeBucket: index,
      inserting: true
    });

    chain.push(val);
    this.recordStep('INSERT', `Successfully inserted ${val} at the end of bucket ${index}.`, {
      activeBucket: index,
      activeChainIndex: chain.length - 1,
      success: true
    });

    return this.steps;
  }

  search(val) {
    this.steps = [];
    const index = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${index}`, { 
      activeBucket: index,
      activeValue: val
    });

    const chain = this.table[index];
    
    if (chain.length === 0) {
      this.recordStep('NOT_FOUND', `Bucket ${index} is empty. Value ${val} not found.`, {
        activeBucket: index,
        notFound: true
      });
      return this.steps;
    }

    for (let i = 0; i < chain.length; i++) {
      this.recordStep('TRAVERSE_CHAIN', `Comparing ${val} with ${chain[i]}`, {
        activeBucket: index,
        activeChainIndex: i,
        traversing: true
      });
      if (chain[i] === val) {
        this.recordStep('FOUND', `Value ${val} found in bucket ${index} at position ${i}!`, {
          activeBucket: index,
          activeChainIndex: i,
          found: true,
          success: true
        });
        return this.steps;
      }
    }

    this.recordStep('NOT_FOUND', `Value ${val} not found in the chain of bucket ${index}.`, {
      activeBucket: index,
      notFound: true
    });

    return this.steps;
  }

  delete(val) {
    this.steps = [];
    const index = this.hash(val);
    
    this.recordStep('HASH_CALCULATION', `Calculated hash(${val}) = ${val} % ${this.size} = ${index}`, { 
      activeBucket: index,
      activeValue: val
    });

    const chain = this.table[index];
    
    if (chain.length === 0) {
      this.recordStep('NOT_FOUND', `Bucket ${index} is empty. Nothing to delete.`, {
        activeBucket: index,
        notFound: true
      });
      return this.steps;
    }

    for (let i = 0; i < chain.length; i++) {
      this.recordStep('TRAVERSE_CHAIN', `Looking for ${val}, checking ${chain[i]}`, {
        activeBucket: index,
        activeChainIndex: i,
        traversing: true
      });
      if (chain[i] === val) {
        this.recordStep('PREPARE_DELETE', `Found value ${val}. Removing from chain...`, {
          activeBucket: index,
          activeChainIndex: i,
          deleting: true
        });
        
        chain.splice(i, 1);
        
        this.recordStep('DELETE', `Successfully deleted ${val} from bucket ${index}.`, {
          activeBucket: index,
          success: true
        });
        return this.steps;
      }
    }

    this.recordStep('NOT_FOUND', `Value ${val} not found in bucket ${index}.`, {
      activeBucket: index,
      notFound: true
    });

    return this.steps;
  }
}

