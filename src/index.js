/**
 * Sample Application Entry Point
 * This is a simple demonstration file
 */

const { greet, calculateSum } = require('./utils/helpers');

function main() {
    console.log('=== Sample Application ===\n');
    
    // Demonstrate greeting function
    const message = greet('World');
    console.log(message);
    
    // Demonstrate calculation
    const numbers = [1, 2, 3, 4, 5];
    const sum = calculateSum(numbers);
    console.log(`\nSum of ${numbers.join(', ')} = ${sum}`);
    
    console.log('\n=== Application Complete ===');
}

// Run the application
if (require.main === module) {
    main();
}

module.exports = { main };
