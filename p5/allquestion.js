
//fizzbuzz
for (let i = 1; i <= 100; i++) {
  let output = '';
  if (i % 3 === 0) output += 'Fizz';
  if (i % 5 === 0) output += 'Buzz';
  console.log(output || i);
}

//even or odd
for (let i = 1; i <= 50; i++) {
  const type = i % 2 === 0 ? 'Even' : 'Odd';
  console.log(`${i} is ${type}`);
}

// Multiples of 7 (1–100)
for (let i = 1; i <= 100; i++) {
  if (i % 7 === 0) {
    console.log(i);
  }
}


//Sum of First N Numbers
let n = 10; // You can change this value
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i;
}
console.log(`Sum of first ${n} numbers is ${sum}`);


// Sum of First N Numbers
const n = 10; // You can change this value
let sum = 0;
for (let i = 1; i <= n; i++) {
  sum += i;
}
console.log(`Sum of first ${n} numbers is ${sum}`);

// Prime Numbers from 1 to 100
function isPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

for (let i = 1; i <= 100; i++) {
  if (isPrime(i)) console.log(i);
}

//Factorial of a Number
const n = 5; // Change as needed
let fact = 1;
for (let i = 1; i <= n; i++) {
  fact *= i;
}
console.log(`Factorial of ${n} is ${fact}`);


//Reverse a Number
let num = 1234;
let reversed = 0;
while (num !== 0) {
  let digit = num % 10;
  reversed = reversed * 10 + digit;
  num = Math.floor(num / 10);
}
console.log(reversed); // 4321




//Palindrome Checker (String or Number)

function isPalindrome(input) {
  const str = input.toString();
  return str === str.split('').reverse().join('');
}

console.log(isPalindrome("madam")); // true
console.log(isPalindrome(121));     // true
console.log(isPalindrome("hello")); // false


//Count Digits in a Number

let num = 123456;
let count = 0;
while (num !== 0) {
  num = Math.floor(num / 10);
  count++;
}
console.log(`Digit count: ${count}`);



//Sum of Digits of a Number
let num = 123;
let sum = 0;
while (num !== 0) {
  sum += num % 10;
  num = Math.floor(num / 10);
}
console.log(`Sum of digits: ${sum}`);


//Find the Greatest of Three Numbers

let a = 10, b = 25, c = 15;
let greatest = a;

if (b > greatest) greatest = b;
if (c > greatest) greatest = c;

console.log(`Greatest number is: ${greatest}`);



//Print a Right-Angled Triangle with Stars
let rows = 5;

for (let i = 1; i <= rows; i++) {
  console.log('*'.repeat(i));
}

//leap year
let year = 2024;

if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
  console.log(`${year} is a leap year`);
} else {
  console.log(`${year} is not a leap year`);
}




//Find All Armstrong Numbers Between 1 and 500
for (let num = 1; num <= 500; num++) {
  let sum = 0;
  let temp = num;
  let digits = num.toString().length;

  while (temp > 0) {
    let digit = temp % 10;
    sum += Math.pow(digit, digits);
    temp = Math.floor(temp / 10);
  }

  if (sum === num) {
    console.log(num);
  }
}

//Generate Fibonacci Series up to N terms
let n = 10;
let a = 0, b = 1;

console.log(a);
console.log(b);

for (let i = 3; i <= n; i++) {
  let c = a + b;
  console.log(c);
  a = b;
  b = c;
}


//QuadHex
for (let i = 1; i <= 100; i++) {
  let output = '';
  if (i % 4 === 0) output += 'quad';
  if (i % 6 === 0) output += 'hex';
  console.log(output || i);
}
1.txt
Displaying 1.txt.