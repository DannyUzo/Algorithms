/**
 * Finds the first occurrence of a pattern in text using Knuth-Morris-Pratt.
 * The precomputed prefix table lets the scan reuse matched text instead of
 * backtracking. Returns the index in JavaScript UTF-16 code units, matching
 * String.prototype.indexOf; an empty pattern matches at index 0.
 *
 * Useful for repeated-prefix patterns and substring search when predictable
 * linear-time scanning is desired.
 *
 * Time: O(n + m), where n is text.length and m is pattern.length.
 * Space: O(m) for the prefix table.
 *
 * @throws {TypeError} If text or pattern is not a string.
 *
 * Example:
 * const kmpSearch = require('./kmp_search');
 * kmpSearch('ababcabcabababd', 'ababd'); // 10
 */
function kmpSearch(text, pattern) {
  if (typeof text !== 'string') {
    throw new TypeError('text must be a string');
  }
  if (typeof pattern !== 'string') {
    throw new TypeError('pattern must be a string');
  }
  if (pattern.length === 0) return 0;

  const prefixLengths = new Array(pattern.length).fill(0);
  let matched = 0;
  let index = 1;

  while (index < pattern.length) {
    if (pattern[index] === pattern[matched]) {
      matched += 1;
      prefixLengths[index] = matched;
      index += 1;
    } else if (matched > 0) {
      matched = prefixLengths[matched - 1];
    } else {
      prefixLengths[index] = 0;
      index += 1;
    }
  }

  let textIndex = 0;
  let patternIndex = 0;
  while (textIndex < text.length) {
    if (text[textIndex] === pattern[patternIndex]) {
      textIndex += 1;
      patternIndex += 1;
      if (patternIndex === pattern.length) {
        return textIndex - patternIndex;
      }
    } else if (patternIndex > 0) {
      patternIndex = prefixLengths[patternIndex - 1];
    } else {
      textIndex += 1;
    }
  }

  return -1;
}

module.exports = kmpSearch;
