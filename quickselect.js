/**
 * Returns the k-th smallest value in a copy of an array using randomized
 * Quickselect (k is 1-based). Quickselect is useful when one order statistic
 * is needed without sorting the entire array; the input must be a dense array
 * of finite numbers and is left unchanged.
 *
 * @param {number[]} values - Array of values to select from.
 * @param {number} k - 1-based rank of the requested value.
 * @returns {number} The k-th smallest value.
 * @throws {TypeError} If values is not an array, k is not an integer, or a
 *   value is not a number.
 * @throws {RangeError} If k is outside 1..values.length or a value is not
 *   finite.
 *
 * Expected time complexity: O(n); worst-case time complexity: O(n^2).
 * Space complexity: O(n) for a copy of the input; partitioning uses O(1)
 * additional space.
 *
 * Example:
 * const quickselect = require('./quickselect');
 * quickselect([7, 2, 1, 6, 8, 5, 3, 4], 4); // 4
 */
function quickselect(values, k) {
  if (!Array.isArray(values)) {
    throw new TypeError('values must be an array');
  }
  if (!Number.isInteger(k)) {
    throw new TypeError('k must be an integer');
  }
  if (k < 1 || k > values.length) {
    throw new RangeError('k must be between 1 and values.length');
  }

  for (let i = 0; i < values.length; i += 1) {
    if (typeof values[i] !== 'number') {
      throw new TypeError(`value at index ${i} must be a number`);
    }
    if (!Number.isFinite(values[i])) {
      throw new RangeError(`value at index ${i} must be finite`);
    }
  }

  const result = values.slice();
  const target = k - 1;
  let left = 0;
  let right = result.length - 1;

  while (left <= right) {
    const pivotIndex = left + Math.floor(Math.random() * (right - left + 1));
    const pivot = result[pivotIndex];
    let lower = left;
    let current = left;
    let upper = right;

    // Three-way partition keeps duplicate values together.
    while (current <= upper) {
      if (result[current] < pivot) {
        [result[lower], result[current]] = [result[current], result[lower]];
        lower += 1;
        current += 1;
      } else if (result[current] > pivot) {
        [result[current], result[upper]] = [result[upper], result[current]];
        upper -= 1;
      } else {
        current += 1;
      }
    }

    if (target < lower) {
      right = lower - 1;
    } else if (target > upper) {
      left = upper + 1;
    } else {
      return result[target];
    }
  }

  // Validation guarantees that target is in range, so this cannot be reached.
  throw new RangeError('Unable to select the requested value');
}

module.exports = quickselect;
