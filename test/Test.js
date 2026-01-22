import { LibNum } from "../src/index.js"

let arr1 = new LibNum([1, 2, 3, 4])

// Row-major (R) - fills rows first
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "R"
})
arr1.print() // [[1, 2], [3, 4]]

// Column-major (C) - fills columns first
arr1.tensorize_vec64({
    type: "int",
    copy: false,
    dimension: 2,
    major: "C"
})
arr1.print() // Should be [[1, 3], [2, 4]]

arr1.alloc_zero({shape:[3, 3, 3, 3], type:"float"})
arr1.print()
console.log(arr1.ixd({index: 0})[0][0][0])