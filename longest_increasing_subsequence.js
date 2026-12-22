/**
 * Returns one longest strictly increasing subsequence of a numeric array.
 * The patience-sorting tails array and predecessor links reconstruct the
 * sequence without modifying the input.
 *
 * Useful when you need the longest ordered, strictly increasing selection
 * from a sequence, such as tracking a trend through noisy measurements.
 *
 * Time: O(n log n), where n is the input length.
 * Space: O(n) for tails and predecessor indices.
 *
 * @throws {TypeError} If values is not an array or contains non-numbers.
 * @throws {RangeError} If values contains a non-finite number.
 *
 * Example:
 * const longestIncreasingSubsequence = require('./longest_increasing_subsequence');
 * longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]); // [2, 3, 7, 18]
 */
function longestIncreasingSubsequence(values) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array');
  }

  const tails = [];
  const previous = new Array(values.length).fill(-1);

  for (let i = 0; i < values.length; i += 1) {
    const value = values[i];
    if (typeof value !== 'number') {
      throw new TypeError(`values[${i}] must be a number`);
    }
    if (!Number.isFinite(value)) {
      throw new RangeError(`values[${i}] must be finite`);
    }

    // Find the first tail whose value is >= value; this keeps the result strict.
    let low = 0;
    let high = tails.length;
    while (low < high) {
      const middle = low + Math.floor((high - low) / 2);
      if (values[tails[middle]] < value) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }

    if (low > 0) previous[i] = tails[low - 1];
    tails[low] = i;
  }

  const result = new Array(tails.length);
  let index = tails.length === 0 ? -1 : tails[tails.length - 1];
  for (let i = result.length - 1; i >= 0; i -= 1) {
    result[i] = values[index];
    index = previous[index];
  }
  return result;
}

module.exports = longestIncreasingSubsequence;
