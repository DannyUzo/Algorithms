const assert = require('assert');
const longestIncreasingSubsequence = require('./longest_increasing_subsequence');

const input = [10, 9, 2, 5, 3, 7, 101, 18];
const original = input.slice();
assert.deepStrictEqual(longestIncreasingSubsequence(input), [2, 3, 7, 18]);
assert.deepStrictEqual(input, original);
assert.deepStrictEqual(longestIncreasingSubsequence([]), []);
assert.deepStrictEqual(longestIncreasingSubsequence([4]), [4]);
assert.deepStrictEqual(longestIncreasingSubsequence([3, 2, 1]), [1]);
assert.deepStrictEqual(longestIncreasingSubsequence([2, 2, 2]), [2]);
assert.deepStrictEqual(longestIncreasingSubsequence([-3, -1, 0, -2, 4]), [-3, -2, 4]);
assert.deepStrictEqual(longestIncreasingSubsequence([1, 3, 2, 4]), [1, 2, 4]);

assert.throws(() => longestIncreasingSubsequence(null), TypeError);
assert.throws(() => longestIncreasingSubsequence('1,2'), TypeError);
assert.throws(() => longestIncreasingSubsequence([1, '2']), TypeError);
assert.throws(() => longestIncreasingSubsequence([, 1]), TypeError);
assert.throws(() => longestIncreasingSubsequence([NaN]), RangeError);
assert.throws(() => longestIncreasingSubsequence([Infinity]), RangeError);
assert.throws(() => longestIncreasingSubsequence([-Infinity]), RangeError);

console.log('Longest increasing subsequence tests passed');
