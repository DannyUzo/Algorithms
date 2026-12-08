/**
 * A disjoint-set (union-find) structure for tracking connected groups.
 * Values supplied at construction are the complete set of members; duplicate
 * values (using Map's SameValueZero key equality) are ignored. `find` uses path
 * compression and `union` uses union by size.
 *
 * Use this when a workload repeatedly merges groups and asks whether two values
 * belong to the same group, such as connectivity queries in an undirected graph.
 *
 * Constructor setup is O(n). `find`, `union`, and `connected` take amortized
 * O(alpha(n)) time, where alpha is the inverse Ackermann function; space is
 * O(n) for the parent and component-size maps.
 *
 * @param {Array<*>} initialValues - Optional values to make disjoint sets for.
 * @throws {TypeError} If initialValues is not an array or is sparse.
 *
 * Example:
 * const UnionFind = require('./union_find');
 * const groups = new UnionFind(['A', 'B', 'C']);
 * groups.union('A', 'B');
 * groups.connected('A', 'B'); // true
 */
class UnionFind {
  constructor(initialValues = []) {
    if (!Array.isArray(initialValues)) {
      throw new TypeError('initialValues must be an array');
    }

    this._parent = new Map();
    this._componentSize = new Map();
    this._components = 0;

    for (let i = 0; i < initialValues.length; i += 1) {
      if (!(i in initialValues)) {
        throw new TypeError(`initialValues must not contain a hole at index ${i}`);
      }
      const value = initialValues[i];
      if (!this._parent.has(value)) {
        this._parent.set(value, value);
        this._componentSize.set(value, 1);
        this._components += 1;
      }
    }
  }

  get size() {
    return this._parent.size;
  }

  get components() {
    return this._components;
  }

  _requireMember(value) {
    if (!this._parent.has(value)) {
      throw new RangeError('value was not included in the initial values');
    }
  }

  find(value) {
    this._requireMember(value);

    let root = value;
    while (true) {
      const parent = this._parent.get(root);
      if (parent === root || (Number.isNaN(parent) && Number.isNaN(root))) {
        break;
      }
      root = parent;
    }

    let current = value;
    while (true) {
      const parent = this._parent.get(current);
      if (parent === root || (Number.isNaN(parent) && Number.isNaN(root))) {
        break;
      }
      this._parent.set(current, root);
      current = parent;
    }

    return root;
  }

  union(first, second) {
    let firstRoot = this.find(first);
    let secondRoot = this.find(second);
    if (firstRoot === secondRoot || (Number.isNaN(firstRoot) && Number.isNaN(secondRoot))) {
      return false;
    }

    if (this._componentSize.get(firstRoot) < this._componentSize.get(secondRoot)) {
      [firstRoot, secondRoot] = [secondRoot, firstRoot];
    }

    this._parent.set(secondRoot, firstRoot);
    this._componentSize.set(
      firstRoot,
      this._componentSize.get(firstRoot) + this._componentSize.get(secondRoot),
    );
    this._componentSize.delete(secondRoot);
    this._components -= 1;
    return true;
  }

  connected(first, second) {
    const firstRoot = this.find(first);
    const secondRoot = this.find(second);
    return firstRoot === secondRoot || (Number.isNaN(firstRoot) && Number.isNaN(secondRoot));
  }
}

module.exports = UnionFind;
