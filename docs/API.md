# API Documentation

## Helper Functions

### `greet(name)`

Greets a person with a friendly message.

**Parameters:**
- `name` (string): The name to greet

**Returns:**
- (string): A greeting message

**Example:**
```javascript
const message = greet('Alice');
console.log(message); // "Hello, Alice! Welcome to the sample repository."
```

---

### `calculateSum(numbers)`

Calculates the sum of an array of numbers.

**Parameters:**
- `numbers` (number[]): Array of numbers to sum

**Returns:**
- (number): The sum of all numbers

**Example:**
```javascript
const sum = calculateSum([1, 2, 3, 4, 5]);
console.log(sum); // 15
```

---

### `isEven(num)`

Checks if a number is even.

**Parameters:**
- `num` (number): The number to check

**Returns:**
- (boolean): True if even, false otherwise

**Example:**
```javascript
console.log(isEven(4)); // true
console.log(isEven(5)); // false
```

---

### `filterEvenNumbers(numbers)`

Filters even numbers from an array.

**Parameters:**
- `numbers` (number[]): Array of numbers

**Returns:**
- (number[]): Array of even numbers

**Example:**
```javascript
const evens = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.log(evens); // [2, 4, 6]
```
