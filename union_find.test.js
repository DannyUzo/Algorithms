const assert = require('assert');
const UnionFind = require('./union_find');

const groups = new UnionFind(['A', 'B', 'C', 'D']);
assert.strictEqual(groups.size, 4);
assert.strictEqual(groups.components, 4);
assert.strictEqual(groups.connected('A', 'B'), false);
assert.strictEqual(groups.union('A', 'B'), true);
assert.strictEqual(groups.union('B', 'C'), true);
assert.strictEqual(groups.connected('A', 'C'), true);
assert.strictEqual(groups.connected('A', 'D'), false);
assert.strictEqual(groups.union('A', 'C'), false);
assert.strictEqual(groups.components, 2);
assert.strictEqual(groups.size, 4);
assert.strictEqual(groups.find('C'), groups.find('A'));

// Duplicate values are one member; all JavaScript values, including NaN, work.
const duplicateValues = new UnionFind([NaN, NaN, undefined, undefined, -0, 0]);
assert.strictEqual(duplicateValues.size, 3);
assert.strictEqual(duplicateValues.components, 3);
assert.strictEqual(duplicateValues.union(NaN, undefined), true);
assert.strictEqual(duplicateValues.connected(NaN, undefined), true);
assert.strictEqual(duplicateValues.connected(-0, 0), true);

assert.strictEqual(new UnionFind().size, 0);
assert.throws(() => new UnionFind(null), TypeError);
assert.throws(() => new UnionFind('abc'), TypeError);
assert.throws(() => new UnionFind([, 'B']), TypeError);
assert.throws(() => groups.find('missing'), RangeError);
assert.throws(() => groups.union('A', 'missing'), RangeError);
assert.throws(() => groups.connected('missing', 'A'), RangeError);

console.log('Union-Find tests passed');
