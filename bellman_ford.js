/**
 * Finds shortest-path distances from a source in a directed, weighted graph.
 *
 * The graph is an adjacency-list object whose node labels are strings and whose
 * neighbor maps associate destination labels with finite numeric edge weights.
 * Unlike Dijkstra's algorithm, Bellman-Ford supports negative edge weights. It
 * throws when a negative-weight cycle is reachable from the source, since no
 * finite shortest distances exist in that case. Unreachable nodes have an
 * Infinity distance, and the input graph is not modified.
 *
 * @param {Record<string, Record<string, number>>} graph - Weighted adjacency list.
 * @param {string} start - Existing source node label.
 * @returns {Record<string, number>} Shortest distance to each graph node.
 * @throws {TypeError} If the graph, neighbor maps, labels, or weights are invalid.
 * @throws {RangeError} If the source is absent or a reachable negative cycle exists.
 *
 * Time complexity: O(VE), where V is the number of nodes and E the number of edges.
 * Space complexity: O(V) for the distance map.
 *
 * Example:
 * const bellmanFord = require('./bellman_ford');
 * bellmanFord({ A: { B: 4, C: 5 }, B: { C: -2 }, C: {} }, 'A');
 * // { A: 0, B: 4, C: 2 }
 */
function bellmanFord(graph, start) {
  if (graph === null || typeof graph !== 'object' || Array.isArray(graph)) {
    throw new TypeError('graph must be an adjacency-list object');
  }

  const nodes = Object.keys(graph);
  if (typeof start !== 'string') {
    throw new TypeError('start must be a string node label');
  }
  if (!Object.prototype.hasOwnProperty.call(graph, start)) {
    throw new RangeError(`start node "${start}" is not in graph`);
  }

  for (const node of nodes) {
    const neighbors = graph[node];
    if (neighbors === null || typeof neighbors !== 'object' || Array.isArray(neighbors)) {
      throw new TypeError(`neighbors for node "${node}" must be an object`);
    }

    for (const [neighbor, weight] of Object.entries(neighbors)) {
      if (!Object.prototype.hasOwnProperty.call(graph, neighbor)) {
        throw new TypeError(`neighbor "${neighbor}" is not a node in graph`);
      }
      if (typeof weight !== 'number' || !Number.isFinite(weight)) {
        throw new TypeError(`weight from "${node}" to "${neighbor}" must be finite`);
      }
    }
  }

  const distances = Object.fromEntries(nodes.map((node) => [node, Infinity]));
  distances[start] = 0;

  // Each pass can extend the shortest known route by one edge.
  for (let pass = 1; pass < nodes.length; pass += 1) {
    let changed = false;

    for (const node of nodes) {
      if (distances[node] === Infinity) continue;

      for (const [neighbor, weight] of Object.entries(graph[node])) {
        const candidate = distances[node] + weight;
        if (candidate < distances[neighbor]) {
          distances[neighbor] = candidate;
          changed = true;
        }
      }
    }

    if (!changed) break;
  }

  // A further improvement means a negative cycle can be reached from start.
  for (const node of nodes) {
    if (distances[node] === Infinity) continue;

    for (const [neighbor, weight] of Object.entries(graph[node])) {
      if (distances[node] + weight < distances[neighbor]) {
        throw new RangeError('graph contains a negative-weight cycle reachable from start');
      }
    }
  }

  return distances;
}

module.exports = bellmanFord;
