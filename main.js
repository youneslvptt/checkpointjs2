/** reverse string 1st problem **/

function reverseString(str) {
    return str.split('').reverse().join('');
}

/** count characters 2nd problem **/

function countCharacters(str) {
    const charCount = {};
    for (let char of str) {
        char = char.toLowerCase();
        if (char >= 'a' && char <= 'z') {
            charCount[char] = (charCount[char] || 0) + 1;
        }
    }
    return charCount;
}
// 3. Capitalize Words
function capitalizeWords(str) {
    return str.split(' ').map(word => 
        word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()
    ).join(' ');
}

// 4. Find Maximum
function findMax(arr) {
    return Math.max(...arr);
}

// 5. Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 6. Sum of Array
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// 7. Filter Array
function filterArray(arr, condition) {
    return arr.filter(condition);
}
// 8. Factorial
function factorial(n) {
    if (n <= 1) return 1;
    return n * factorial(n - 1);
}

// 9. Prime Number Check
function isPrime(num) {
    if (num <= 1) return false;
    if (num <= 3) return true;
    if (num % 2 === 0 || num % 3 === 0) return false;
    
    for (let i = 5; i * i <= num; i += 6) {
        if (num % i === 0 || num % (i + 2) === 0) return false;
    }
    return true;
}

// 10. Fibonacci Sequence
function fibonacci(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];
    
    let sequence = [0, 1];
    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }
    return sequence;
}