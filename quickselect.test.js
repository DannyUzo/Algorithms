const assert = require('assert');
const quickselect = require('./quickselect');

const input = [7, 2, 1, 6, 8, 5, 3, 4];
const original = input.slice();
assert.strictEqual(quickselect(input, 4), 4);
assert.deepStrictEqual(input, original);
assert.strictEqual(quickselect([3, 1, 2, 2, 4], 2), 2);
assert.strictEqual(quickselect([3, 1, 2, 2, 4], 3), 2);
assert.strictEqual(quickselect([-5, 0, 12], 1), -5);
assert.strictEqual(quickselect([-5, 0, 12], 3), 12);
assert.strictEqual(quickselect([9], 1), 9);

assert.throws(() => quickselect(null, 1), TypeError);
assert.throws(() => quickselect('3,2,1', 1), TypeError);
assert.throws(() => quickselect([1, 2], 1.5), TypeError);
assert.throws(() => quickselect([1, 2], '1'), TypeError);
assert.throws(() => quickselect([], 1), RangeError);
assert.throws(() => quickselect([1, 2], 0), RangeError);
assert.throws(() => quickselect([1, 2], 3), RangeError);
assert.throws(() => quickselect([1, '2'], 1), TypeError);
assert.throws(() => quickselect([1, NaN], 1), RangeError);
assert.throws(() => quickselect([Infinity], 1), RangeError);
assert.throws(() => quickselect([, 1], 1), TypeError);

console.log('Quickselect tests passed');
