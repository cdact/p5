function reverseDigit(num) {
  let reversed = 0;
  let n = Math.abs(num);
  while (n > 0) {
    let digit = n % 10;         
    reversed = reversed * 10 + digit; 
    n = Math.floor(n / 10);     
  }
 
  return num < 0 ? -reversed : reversed;
}

// Example usage:
console.log(reverseDigit(12345));   // Output: 54321
console.log(reverseDigit(-678));    // Output: -876

