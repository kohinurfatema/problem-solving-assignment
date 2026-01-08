// JavaScript Problem-Solving Assignment
// Solve all 10 problems using plain JavaScript

// ============================================
// Problem 1: Reverse a String
// ============================================
function reverseString(str) {
    // Split the string into an array, reverse it, and join it back
    return str.split('').reverse().join('');
}

// ============================================
// Problem 2: Count Vowels in a String
// ============================================
function countVowels(str) {
    const vowels = "aeiouAEIOU";                       
    let count = 0;
    for (let char of str) {
        if (vowels.includes(char)) {
            count++;
        }
    }
    return count;
}

// ============================================
// Problem 3: Check for Palindrome
// ============================================
function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

// ============================================
// Problem 4: Find the Maximum Number
// ============================================
function findMax(arr) {
    return Math.max(...arr);
}

// ============================================
// Problem 5: Remove Duplicates from an Array
// ============================================
function removeDuplicates(arr) {
    // Using Set is the most efficient way to get unique values
    return [...new Set(arr)];
}

// ============================================
// Problem 6: Sum of All Numbers in an Array
// ============================================
function sumArray(arr) {
    return arr.reduce((acc, current) => acc + current, 0);
}

// ============================================
// Problem 7: Find Even Numbers in an Array
// ============================================
function findEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// ============================================
// Problem 8: Capitalize First Letter of Each Word
// ============================================
function capitalizeWords(str) {
    return str.split(' ')
              .map(word => word.charAt(0).toUpperCase() + word.slice(1))
              .join(' ');
}

// ============================================
// Problem 9: Find the Factorial of a Number
// ============================================
function factorial(num) {
    let result = 1;
    for (let i = 1; i <= num; i++) {
        result *= i;
    }
    return result;
}

// ============================================
// Problem 10: PingPong Challenge
// ============================================
function pingPong() {
    for (let i = 1; i <= 20; i++) {
        if (i % 3 === 0 && i % 5 === 0) {
            console.log("PingPong");
        } else if (i % 3 === 0) {
            console.log("Ping");
        } else if (i % 5 === 0) {
            console.log("Pong");
        } else {
            console.log(i);
        }
    }
}


// ============================================
// TEST YOUR SOLUTIONS
// ============================================

console.log("--- Problem 1: Reverse String ---");
console.log(reverseString("hello")); // Expected: "olleh"

console.log("\n--- Problem 2: Count Vowels ---");
console.log(countVowels("programming")); // Expected: 3

console.log("\n--- Problem 3: Palindrome Check ---");
console.log(isPalindrome("madam")); // Expected: true
console.log(isPalindrome("hello")); // Expected: false

console.log("\n--- Problem 4: Find Maximum ---");
console.log(findMax([5, 1, 9, 3])); // Expected: 9

console.log("\n--- Problem 5: Remove Duplicates ---");
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); // Expected: [1, 2, 3, 4]

console.log("\n--- Problem 6: Sum Array ---");
console.log(sumArray([1, 2, 3, 4])); // Expected: 10

console.log("\n--- Problem 7: Find Even Numbers ---");
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); // Expected: [2, 4, 6]

console.log("\n--- Problem 8: Capitalize Words ---");
console.log(capitalizeWords("hello world")); // Expected: "Hello World"

console.log("\n--- Problem 9: Factorial ---");
console.log(factorial(5)); // Expected: 120

console.log("\n--- Problem 10: PingPong ---");
pingPong(); // Expected: 1, 2, Ping, 4, Pong, Ping, 7, 8, Ping, Pong, 11, Ping, 13, 14, PingPong, 16, 17, Ping, 19, Pong
