# Quickselect

`quickselect.js` returns the k-th smallest value in a numeric array, with `k` counted from 1. It is useful when you need one order statistic—such as a median or a percentile—without sorting every item. The implementation uses randomized pivots and three-way partitioning, handles duplicates, validates that the input is a dense array of finite numbers and that `k` is an in-range integer, and does not modify the input.

Expected time complexity is **O(n)**; worst-case time complexity is **O(n²)**. Space complexity is **O(n)** for the copied input, plus **O(1)** partitioning space.

```js
const quickselect = require('../quickselect');

quickselect([7, 2, 1, 6, 8, 5, 3, 4], 4); // 4 (the 4th-smallest value)
```

Run the tests from the repository root with `node quickselect.test.js`.
