const assert = require('assert');
const bellmanFord = require('./bellman_ford');

const graph = {
  A: { B: 4, C: 5 },
  B: { C: -2 },
  C: {},
  isolated: {},
  disconnectedX: { disconnectedY: -2 },
  disconnectedY: { disconnectedX: 1 },
};
const originalGraph = JSON.stringify(graph);
assert.deepStrictEqual(bellmanFord(graph, 'A'), {
  A: 0,
  B: 4,
  C: 2,
  isolated: Infinity,
  disconnectedX: Infinity,
  disconnectedY: Infinity,
});
assert.strictEqual(JSON.stringify(graph), originalGraph);
assert.deepStrictEqual(bellmanFord({ only: {} }, 'only'), { only: 0 });
assert.deepStrictEqual(bellmanFord({ A: { B: 0 }, B: {} }, 'A'), { A: 0, B: 0 });

assert.throws(() => bellmanFord(null, 'A'), TypeError);
assert.throws(() => bellmanFord([], 'A'), TypeError);
assert.throws(() => bellmanFord({ A: [] }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: null }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: { missing: 1 } }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: { B: '1' }, B: {} }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: { B: NaN }, B: {} }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: { B: Infinity }, B: {} }, 'A'), TypeError);
assert.throws(() => bellmanFord({ A: {} }, 1), TypeError);
assert.throws(() => bellmanFord({ A: {} }, 'missing'), RangeError);
assert.throws(
  () => bellmanFord({ A: { B: 1 }, B: { A: -2 } }, 'A'),
  RangeError,
);

console.log('Bellman-Ford tests passed');
