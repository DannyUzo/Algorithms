const assert = require('assert');
const Trie = require('./trie');

const words = new Trie();
assert.strictEqual(words.size, 0);
assert.strictEqual(words.search('apple'), false);
assert.strictEqual(words.startsWith('app'), false);
assert.strictEqual(words.startsWith(''), false);

assert.strictEqual(words.insert('apple'), true);
assert.strictEqual(words.insert('app'), true);
assert.strictEqual(words.insert('apple'), false);
assert.strictEqual(words.size, 2);
assert.strictEqual(words.search('apple'), true);
assert.strictEqual(words.search('app'), true);
assert.strictEqual(words.search('ap'), false);
assert.strictEqual(words.startsWith('ap'), true);
assert.strictEqual(words.startsWith('apple pie'), false);

// Removing one word preserves shared prefixes and descendants.
assert.strictEqual(words.delete('app'), true);
assert.strictEqual(words.search('app'), false);
assert.strictEqual(words.startsWith('app'), true);
assert.strictEqual(words.search('apple'), true);
assert.strictEqual(words.delete('app'), false);
assert.strictEqual(words.delete('apple'), true);
assert.strictEqual(words.startsWith('app'), false);
assert.strictEqual(words.size, 0);
assert.strictEqual(words.startsWith(''), false);

// The empty string is a valid word and prefix; code points support emoji.
assert.strictEqual(words.insert(''), true);
assert.strictEqual(words.search(''), true);
assert.strictEqual(words.startsWith(''), true);
assert.strictEqual(words.delete(''), true);
assert.strictEqual(words.search(''), false);
assert.strictEqual(words.insert('🙂cat'), true);
assert.strictEqual(words.startsWith('🙂'), true);
assert.strictEqual(words.search('🙂cat'), true);
assert.strictEqual(words.delete('🙂cat'), true);

assert.throws(() => words.insert(null), TypeError);
assert.throws(() => words.search(123), TypeError);
assert.throws(() => words.startsWith(undefined), TypeError);
assert.throws(() => words.delete({}), TypeError);

console.log('Trie tests passed');
