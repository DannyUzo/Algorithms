# Data Structures and Algorithms Overview

This repository contains implementations of various data structures and algorithms based on the concepts covered in a video tutorial on Data Structures and Algorithms. The tutorial covered a wide range of topics including:

- Stacks
- Queues
- Similarities and differences between stacks and queues
- Sets
- Binary Search Tree
- Linked Lists
- Tries
- Essential methods such as `peek`, `pop`,`push`, `size`, `reduce`, `repeat`, `unshift`, `shift`.

## Implemented Algorithms

### Stack Algorithm

Utilizing the knowledge gained from the tutorial, I derived different approaches to implement the stack algorithm. These implementations can be found in the `practicestack.js` file.

### Mean and Median Calculation

Additionally, I wrote simple algorithms to find the mean and median of an array of numbers. These algorithms are implemented in their respective files.

### Fibonacci

The `fibonacci.js` file contains an iterative implementation of the Fibonacci sequence. It returns the value at a zero-based index, validates that the input is a non-negative integer, and runs in **O(n)** time with **O(1)** space.

```js
const fibonacci = require('./fibonacci');

fibonacci(0); // 0
fibonacci(6); // 8
```

### Merge Sorted Arrays

The `merge_sorted_arrays.js` file contains an implementation for merging two sorted arrays into a single sorted array. It validates that both inputs are arrays, efficiently combines them using a two-pointer approach, and runs in **O(n + m)** time with **O(n + m)** space.

```js
const mergeSortedArrays = require('./merge_sorted_arrays');

mergeSortedArrays([1, 3, 5], [2, 4, 6]); // [1, 2, 3, 4, 5, 6]
```

### Insertion Sort

The `insertion_sort.js` file sorts a copy of an array of finite numbers in ascending order. It inserts each value into its correct position in the already-sorted prefix, so it is especially useful for small or nearly sorted inputs. It rejects non-arrays and arrays containing non-finite or non-number values, and leaves the original array unchanged.

Average and worst-case time complexity are **O(n²)**; best-case time for an already sorted array is **O(n)**. Space complexity is **O(n)** because the implementation returns a sorted copy.

```js
const insertionSort = require('./insertion_sort');
const assert = require('assert');

assert.deepStrictEqual(insertionSort([5, 2, 4, 6, 1, 3]), [1, 2, 3, 4, 5, 6]);
assert.deepStrictEqual(insertionSort([]), []);
assert.deepStrictEqual(insertionSort([1, 2, 3]), [1, 2, 3]);
```

### Queue

The `queue.js` file implements a first-in, first-out (FIFO) queue. It supports initializing from an array (which it copies), `enqueue`, `dequeue`, `peek`, `clear`, and `size` / `isEmpty` accessors. It accepts any values; attempting to dequeue or peek when empty throws a `RangeError`, and a non-array constructor argument throws a `TypeError`.

Enqueue and dequeue are **O(1) amortized**. Dequeue can take **O(n)** on an occasional compaction, which avoids shifting the entire array on every removal. Space complexity is **O(n)** for the stored elements.

```js
const Queue = require('./queue');
const assert = require('assert');

const queue = new Queue(['Ada', 'Grace']);
assert.strictEqual(queue.dequeue(), 'Ada');
queue.enqueue('Linus');
assert.strictEqual(queue.peek(), 'Grace');
assert.strictEqual(queue.size, 2);
```

Run the queue tests with `node queue.test.js`.

### Singly Linked List

The `linked_list.js` file implements a singly linked list that preserves insertion order. It copies initial values into nodes, accepts values of any type, and validates that the optional constructor argument is an array. `append` and `prepend` add values, `contains` searches by strict equality, `remove` deletes the first matching value, and `toArray` returns the values in order. The `size` and `isEmpty` accessors report the current state; `clear` empties the list.

Appending and prepending take **O(1)** time. Searching with `contains` or removing a value takes **O(n)** time, and `toArray` takes **O(n)** time. The list uses **O(n)** space for its nodes.

```js
const LinkedList = require('./linked_list');
const assert = require('assert');

const list = new LinkedList(['Ada', 'Grace']);
list.append('Linus');
assert.strictEqual(list.remove('Grace'), true);
assert.deepStrictEqual(list.toArray(), ['Ada', 'Linus']);
```

### Breadth-First Search

The `breadth_first_search.js` file traverses a directed graph from a starting node, visiting reachable nodes in layers by their distance from the start. It uses an adjacency-list object with string node labels and arrays of neighbors. The start node and every referenced neighbor must exist in the graph; malformed graphs and invalid labels are rejected. Breadth-first search is useful for exploring reachability and for finding shortest paths in unweighted graphs (path reconstruction requires recording predecessors).

Time complexity is **O(V + E)** and extra space complexity is **O(V)**, where `V` is the number of nodes and `E` is the number of edges.

```js
const breadthFirstSearch = require('./breadth_first_search');

breadthFirstSearch({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A');
// ['A', 'B', 'C', 'D']
```

Run the tests with `node breadth_first_search.test.js`.

### Depth-First Search

The `depth_first_search.js` file traverses a directed graph from a starting node, following each branch as far as possible before backtracking. It uses an adjacency-list object with string node labels and arrays of neighbors, and rejects malformed graphs, invalid labels, and start nodes that do not exist. Depth-first search is useful for reachability and exploring structure; it also forms the basis of cycle detection and topological sorting. Unlike breadth-first search, it does not find shortest paths in an unweighted graph.

Time complexity is **O(V + E)** and extra space complexity is **O(V)**, where `V` is the number of nodes and `E` is the number of edges.

```js
const depthFirstSearch = require('./depth_first_search');

depthFirstSearch({ A: ['B', 'C'], B: ['D'], C: [], D: [] }, 'A');
// ['A', 'B', 'D', 'C']
```

Run the tests with `node depth_first_search.test.js`.

### Topological Sort

The `topological_sort.js` file orders the nodes of a directed acyclic graph (DAG) so that every node appears before its dependents. It uses Kahn's algorithm, which repeatedly selects nodes with no remaining incoming edges. This is useful for scheduling build steps, resolving dependencies, and ordering course prerequisites. The function validates the adjacency-list object, neighbor arrays, string labels, and that every referenced neighbor exists; it throws a `RangeError` when the graph contains a cycle.

Time complexity is **O(V + E)** and space complexity is **O(V)**, where `V` is the number of nodes and `E` is the number of edges.

```js
const topologicalSort = require('./topological_sort');

topologicalSort({ plan: ['build'], build: ['test'], test: [] });
// ['plan', 'build', 'test']
```

Run the tests with `node topological_sort.test.js`.

### Dijkstra's Shortest-Path Algorithm

The `dijkstra.js` file computes the shortest distance from a source node to every node in a directed weighted graph. Use it for routing and other shortest-path problems when every edge has a non-negative weight; it returns `Infinity` for unreachable nodes. The function validates the graph, source node, neighbor references, and finite non-negative numeric weights without changing the input graph.

Time complexity is **O(V² + E)** and space complexity is **O(V)**, where `V` is the number of nodes and `E` is the number of edges.

```js
const dijkstra = require('./dijkstra');

dijkstra({ A: { B: 4, C: 1 }, B: { D: 1 }, C: { B: 2, D: 5 }, D: {} }, 'A');
// { A: 0, B: 3, C: 1, D: 4 }
```

Run the tests with `node dijkstra.test.js`.

### Bellman-Ford Shortest-Path Algorithm

The `bellman_ford.js` file computes shortest distances from a source in a directed, weighted graph, including graphs with negative edge weights. It is useful when negative edges are possible and you need to detect a negative-weight cycle reachable from the source; such a cycle makes finite shortest distances undefined, so the function throws a `RangeError`. Unreachable nodes are returned with distance `Infinity`. The function validates the graph structure, source node, neighbor references, and finite numeric weights, and does not modify the input graph.

Time complexity is **O(VE)** and space complexity is **O(V)**, where `V` is the number of nodes and `E` is the number of edges.

```js
const bellmanFord = require('./bellman_ford');

bellmanFord({ A: { B: 4, C: 5 }, B: { C: -2 }, C: {} }, 'A');
// { A: 0, B: 4, C: 2 }
```

Run the tests with `node bellman_ford.test.js`.

### Liskov Substitution Principle