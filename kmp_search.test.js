const assert = require('assert');
const kmpSearch = require('./kmp_search');

assert.strictEqual(kmpSearch('ababcabcabababd', 'ababd'), 10);
assert.strictEqual(kmpSearch('aaaaab', 'aaab'), 2);
assert.strictEqual(kmpSearch('mississippi', 'issip'), 4);
assert.strictEqual(kmpSearch('hello', 'world'), -1);
assert.strictEqual(kmpSearch('', 'x'), -1);
assert.strictEqual(kmpSearch('anything', ''), 0);
assert.strictEqual(kmpSearch('', ''), 0);
assert.strictEqual(kmpSearch('🙂abc🙂', 'abc'), 2);

assert.throws(() => kmpSearch(null, 'x'), TypeError);
assert.throws(() => kmpSearch('text', undefined), TypeError);
assert.throws(() => kmpSearch(42, '2'), TypeError);
assert.throws(() => kmpSearch('text', {}), TypeError);

console.log('KMP search tests passed');
