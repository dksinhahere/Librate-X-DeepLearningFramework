class LibNum {
  constructor(array) {
    this.array = array;
    this.shape = [array.length];
    this.type = "int";
    this.major = "R";
    this.dimension = 1;
  }

  
    alloc_zero(props) {
        const { shape, type = "int" } = props;
        this.array = this.generateArray(shape, 0, type);
        return this;
    }

    javascriptalloc_zero(props) {
        const { shape, type = "int" } = props;
        this.array = this.generateArray(shape, 0, type);
        return this;
    }

    generateArray(shape, value, type = "number") {
        if (!Array.isArray(shape) || shape.length === 0) {
            switch (type) {
            case "int":    return Math.trunc(value);
            case "float":  return Number(value);
            case "string": return String(value);
            case "bool":   return Boolean(value);
            default:       return value;
            }
        }
        const [size, ...rest] = shape;
        return Array.from({ length: size }, () => {
            return this.generateArray(rest, value, type);
        });
    }

    ixd(props) {
        const {index} = props
        return this.array[index]
    }

  tensorize_vec64(props) {
    const { type = "int", copy = false, dimension, major = "R" } = props;
    
    // Flatten the array first if it's already temporized
    const flatArray = this.flatten(this.array);
    const size = flatArray.length;

    // Validate dimension
    if (size % dimension !== 0) {
      throw new Error(
        `Array length ${size} does not fit evenly into ${dimension} dimension(s)`
      );
    }

    const remaining = size / dimension;

    // Type validation and conversion
    const validateAndConvert = (value, targetType) => {
      switch (targetType) {
        case "int":
          const intVal = parseInt(value);
          if (isNaN(intVal)) {
            throw new Error(`Cannot convert ${value} to int`);
          }
          return intVal;
        
        case "float":
          const floatVal = parseFloat(value);
          if (isNaN(floatVal)) {
            throw new Error(`Cannot convert ${value} to float`);
          }
          return floatVal;
        
        case "bool":
          if (typeof value === "boolean") return value;
          if (typeof value === "number") return value !== 0;
          if (typeof value === "string") {
            const lower = value.toLowerCase();
            if (lower === "true" || lower === "1") return true;
            if (lower === "false" || lower === "0") return false;
          }
          throw new Error(`Cannot convert ${value} to bool`);
        
        case "string":
          return String(value);
        
        default:
          throw new Error(`Unknown type: ${targetType}`);
      }
    };

    // Process array
    const workingArray = copy ? [...flatArray] : flatArray;
    const typedArray = workingArray.map(val => validateAndConvert(val, type));

    // Calculate shape and reshape
    const shape = this.calculateShape(size, dimension, remaining);
    const tensor = this.reshapeArray(typedArray, shape, major);

    // Update instance properties
    this.array = tensor;
    this.shape = shape;
    this.type = type;
    this.major = major;
    this.dimension = dimension;
    this.size = size;

    // Return this for chaining
    return this;
  }

  calculateShape(size, dimension, remaining) {
    // For 1D tensor
    if (dimension === 1) {
      return [size];
    }
    
    // For 2D tensor
    if (dimension === 2) {
      return [remaining, 2];
    }

    // For higher dimensions, create balanced shape
    const shape = [];
    let remainingSize = size;
    
    for (let i = 0; i < dimension - 1; i++) {
      const factor = Math.floor(Math.pow(remainingSize, 1 / (dimension - i)));
      shape.push(factor);
      remainingSize = Math.floor(remainingSize / factor);
    }
    shape.push(remainingSize);
    
    return shape;
  }

  reshapeArray(array, shape, major) {
    if (shape.length === 1) {
      return array;
    }

    if (shape.length === 2) {
      const [rows, cols] = shape;
      const result = [];
      
      if (major === "R") {
        // Row-major order
        for (let i = 0; i < rows; i++) {
          result.push(array.slice(i * cols, (i + 1) * cols));
        }
      } else {
        // Column-major order (C)
        for (let i = 0; i < rows; i++) {
          const row = [];
          for (let j = 0; j < cols; j++) {
            row.push(array[j * rows + i]);
          }
          result.push(row);
        }
      }
      
      return result;
    }

    // For higher dimensions, recursively reshape
    const [first, ...rest] = shape;
    const sliceSize = array.length / first;
    const result = [];
    
    for (let i = 0; i < first; i++) {
      const slice = array.slice(i * sliceSize, (i + 1) * sliceSize);
      result.push(this.reshapeArray(slice, rest, major));
    }
    
    return result;
  }

  // Print method to display the tensor
  print() {
    console.log(this.array);
  }

  // Print with shape information
  printInfo() {
    console.log(`Shape: [${this.shape.join(', ')}]`);
    console.log(`Type: ${this.type}`);
    console.log(`Major: ${this.major}`);
    console.log(`Dimension: ${this.dimension}`);
    console.log(`Data:`, this.array);
  }

  // Utility method to flatten tensor back to 1D array
  flatten(tensor = this.array) {
    if (!Array.isArray(tensor)) {
      return [tensor];
    }
    return tensor.reduce((acc, val) => acc.concat(this.flatten(val)), []);
  }

  // Get element at specific indices
  get(...indices) {
    let current = this.array;
    for (const idx of indices) {
      current = current[idx];
    }
    return current;
  }
}

export { LibNum };
