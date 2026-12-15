/**
 * A prefix tree (Trie) for storing unique strings and querying exact words or
 * prefixes. Iteration is by Unicode code point, so supplementary characters
 * are handled as one edge. The empty string is a valid word and prefix.
 *
 * Use a Trie for fast prefix lookups, such as autocomplete, dictionary search,
 * and filtering large sets of strings by a shared beginning.
 *
 * `insert`, `search`, `startsWith`, and `delete` each take O(L) time, where L
 * is the input string's number of Unicode code points. Storage is O(C), where
 * C is the total number of code points across stored words (shared prefixes
 * occupy the same nodes).
 *
 * @throws {TypeError} If a word or prefix is not a string.
 *
 * Example:
 * const Trie = require('./trie');
 * const words = new Trie();
 * words.insert('apple');
 * words.search('apple'); // true
 * words.startsWith('app'); // true
 */
class Trie {
  constructor() {
    this._root = { children: new Map(), isWord: false };
    this._size = 0;
  }

  get size() {
    return this._size;
  }

  _requireString(value, name) {
    if (typeof value !== 'string') {
      throw new TypeError(`${name} must be a string`);
    }
  }

  _findNode(text) {
    let node = this._root;
    for (const character of text) {
      node = node.children.get(character);
      if (node === undefined) return undefined;
    }
    return node;
  }

  insert(word) {
    this._requireString(word, 'word');
    let node = this._root;
    for (const character of word) {
      if (!node.children.has(character)) {
        node.children.set(character, { children: new Map(), isWord: false });
      }
      node = node.children.get(character);
    }
    if (node.isWord) return false;
    node.isWord = true;
    this._size += 1;
    return true;
  }

  search(word) {
    this._requireString(word, 'word');
    const node = this._findNode(word);
    return node !== undefined && node.isWord;
  }

  startsWith(prefix) {
    this._requireString(prefix, 'prefix');
    if (prefix === '') return this._size > 0;
    return this._findNode(prefix) !== undefined;
  }

  delete(word) {
    this._requireString(word, 'word');
    let node = this._root;
    const path = [];

    for (const character of word) {
      const child = node.children.get(character);
      if (child === undefined) return false;
      path.push({ parent: node, character, child });
      node = child;
    }

    if (!node.isWord) return false;
    node.isWord = false;
    this._size -= 1;

    for (let i = path.length - 1; i >= 0; i -= 1) {
      const { parent, character, child } = path[i];
      if (child.isWord || child.children.size > 0) break;
      parent.children.delete(character);
    }
    return true;
  }
}

module.exports = Trie;
