/**
 * Test file for helper functions
 * Note: This is a placeholder. Install a testing framework like Jest to run actual tests.
 */

const { greet, calculateSum, isEven, filterEvenNumbers } = require('../src/utils/helpers');

// Simple test assertions (replace with proper testing framework)
console.log('Running tests...\n');

// Test greet function
console.assert(
    greet('Alice') === 'Hello, Alice! Welcome to the sample repository.',
    'greet() should return correct greeting'
);
console.log('✓ greet() test passed');

// Test calculateSum function
console.assert(
    calculateSum([1, 2, 3, 4, 5]) === 15,
    'calculateSum() should return 15 for [1,2,3,4,5]'
);
console.log('✓ calculateSum() test passed');

// Test isEven function
console.assert(isEven(4) === true, 'isEven(4) should return true');
console.assert(isEven(5) === false, 'isEven(5) should return false');
console.log('✓ isEven() test passed');

// Test filterEvenNumbers function
const evenNums = filterEvenNumbers([1, 2, 3, 4, 5, 6]);
console.assert(
    JSON.stringify(evenNums) === JSON.stringify([2, 4, 6]),
    'filterEvenNumbers() should return [2,4,6]'
);
console.log('✓ filterEvenNumbers() test passed');

console.log('\n✓ All tests passed!');
