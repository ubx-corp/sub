/**
 * Helper utility functions
 */

/**
 * Greets a person with a friendly message
 * @param {string} name - The name to greet
 * @returns {string} A greeting message
 */
function greet(name) {
    return `Hello, ${name}! Welcome to the sample repository.`;
}

/**
 * Calculates the sum of an array of numbers
 * @param {number[]} numbers - Array of numbers to sum
 * @returns {number} The sum of all numbers
 */
function calculateSum(numbers) {
    return numbers.reduce((acc, num) => acc + num, 0);
}

/**
 * Checks if a number is even
 * @param {number} num - The number to check
 * @returns {boolean} True if even, false otherwise
 */
function isEven(num) {
    return num % 2 === 0;
}

/**
 * Filters even numbers from an array
 * @param {number[]} numbers - Array of numbers
 * @returns {number[]} Array of even numbers
 */
function filterEvenNumbers(numbers) {
    return numbers.filter(isEven);
}

module.exports = {
    greet,
    calculateSum,
    isEven,
    filterEvenNumbers
};
