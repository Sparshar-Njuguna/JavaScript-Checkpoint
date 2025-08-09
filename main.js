// ===============================
// String Manipulation Functions
// ===============================

// 1. Reverse a String
function reverseString(str) {
    return str.split("").reverse().join("");
}

// 2. Count Characters
function countCharacters(str) {
    return str.length;
}

// 3. Capitalize Words
function capitalizeWords(sentence) {
    return sentence
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// ===============================
// Array Functions
// ===============================

// 4. Find Maximum Value
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum Value
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array
function filterArray(arr, conditionFn) {
    return arr.filter(conditionFn);
}

// ===============================
// Mathematical Functions
// ===============================

// 8. Factorial
function factorial(n) {
    if (n < 0) return null;
    if (n === 0) return 1;
    return n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacciSequence(terms) {
    if (terms <= 0) return [];
    if (terms === 1) return [0];
    let seq = [0, 1];
    while (seq.length < terms) {
        seq.push(seq[seq.length - 1] + seq[seq.length - 2]);
    }
    return seq;
}

// ===============================
// Example Calls (Optional Testing)
// ===============================
console.log("Reverse String:", reverseString("hello"));
console.log("Count Characters:", countCharacters("hello world"));
console.log("Capitalize Words:", capitalizeWords("hello world"));

console.log("Find Max:", findMax([4, 7, 1, 9]));
console.log("Find Min:", findMin([4, 7, 1, 9]));
console.log("Sum Array:", sumArray([4, 7, 1, 9]));
console.log("Filter Array (nums > 5):", filterArray([4, 7, 1, 9], num => num > 5));

console.log("Factorial of 5:", factorial(5));
console.log("Is 7 Prime?:", isPrime(7));
console.log("Fibonacci (10 terms):", fibonacciSequence(10));