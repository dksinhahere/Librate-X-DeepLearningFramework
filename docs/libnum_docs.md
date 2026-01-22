# LibNum Documentation

## Overview

LibNum is a JavaScript library for numerical computing and tensor operations. It provides methods for creating, manipulating, and reshaping multi-dimensional arrays.

## Installation

```javascript
import { LibNum } from "../src/index.js"
```

## Constructor

### `new LibNum(array)`

Creates a new LibNum instance from an array.

**Parameters:**
- `array` (Array): Initial array data

**Example:**
```javascript
let arr1 = new LibNum([1, 2, 3, 4])
```

---

## Methods

### `tensorize_vec64(props)`

Reshapes a 1D vector into a multi-dimensional tensor using either row-major or column-major ordering.

**Parameters:**
- `props` (Object): Configuration object
  - `type` (string): Data type - `"int"`, `"float"`, `"string"`, or `"bool"`
  - `copy` (boolean): Whether to create a copy of the array
  - `dimension` (number): Target dimension for each axis (creates square/cubic tensors)
  - `major` (string): Fill order - `"R"` for row-major or `"C"` for column-major

**Row-Major (R):** Fills rows first (default in most languages like C, Python NumPy)
- Elements are arranged consecutively along rows
- Example: `[1, 2, 3, 4]` → `[[1, 2], [3, 4]]`

**Column-Major (C):** Fills columns first (used in Fortran, MATLAB, R)
- Elements are arranged consecutively down columns
- Example: `[1, 2, 3, 4]` → `[[1, 3], [2, 4]]`

**Returns:** `this` (for method chaining)

**Examples:**

```javascript
let arr1 = new LibNum([1, 2, 3, 4])

// Row-major ordering (fills rows first)
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "R"
})
arr1.print() // Output: [[1, 2], [3, 4]]

// Column-major ordering (fills columns first)
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "C"
})
arr1.print() // Output: [[1, 3], [2, 4]]
```

---

### `alloc_zero(props)`

Allocates a new multi-dimensional array filled with zeros.

**Parameters:**
- `props` (Object): Configuration object
  - `shape` (Array): Array defining the dimensions, e.g., `[3, 3]` for 3×3, `[2, 3, 4]` for 2×3×4
  - `type` (string, optional): Data type - `"int"`, `"float"`, `"string"`, or `"bool"`. Default: `"int"`

**Returns:** `this` (for method chaining)

**Examples:**

```javascript
let arr1 = new LibNum([])

// Create a 3×3 matrix of zeros (floats)
arr1.alloc_zero({
    shape: [3, 3], 
    type: "float"
})
arr1.print()
// Output:
// [[0, 0, 0],
//  [0, 0, 0],
//  [0, 0, 0]]

// Create a 3×3×3 tensor of zeros (floats)
arr1.alloc_zero({
    shape: [3, 3, 3], 
    type: "float"
})
arr1.print()
// Output: 3D array with all zeros
```

**Type Conversions:**
- `"int"`: Truncates to integer using `Math.trunc()`
- `"float"`: Converts to floating-point number
- `"string"`: Converts to string representation
- `"bool"`: Converts to boolean value

---

### `print()`

Prints the current array to the console.

**Returns:** `undefined`

**Example:**
```javascript
arr1.print() // Displays array in console
```

---

## Complete Example

```javascript
import { LibNum } from "../src/index.js"

// Create a 1D array
let arr1 = new LibNum([1, 2, 3, 4])

// Reshape to 2D using row-major order
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "R"
})
arr1.print() // [[1, 2], [3, 4]]

// Reshape to 2D using column-major order
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "C"
})
arr1.print() // [[1, 3], [2, 4]]

// Allocate a 3×3×3 tensor of zeros
arr1.alloc_zero({
    shape: [3, 3, 3], 
    type: "float"
})
arr1.print() // 3D array of zeros
```

---

## Notes

- All methods return `this` to enable method chaining
- The library modifies the internal `array` property of the LibNum instance
- Row-major and column-major ordering affects how 1D data is interpreted as multi-dimensional arrays
- `alloc_zero` replaces the existing array with a new zero-filled array of the specified shape

## idx
Get Array's Value using index
```
arr1.alloc_zero({shape:[3, 3, 3, 3], type:"float"})
arr1.print()
console.log(arr1.ixd({index: 0}))
```

### Indices Chaining
```
console.log(arr1.ixd({index: 0})[0])
```
we can get value using index chaining
when we do arr1.ixd({index: 0}), we get an raw array
after getting raw array you can do default indexing like this []

```
console.log(arr1.ixd({index: 0})[0][0])
```