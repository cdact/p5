function factorial(n) {
  let fact = 1;
  for (let i = 2; i <= n; i++) {
    fact *= i;
  }
  console.log(`Factorial of ${n}:`, fact);
}
factorial(5); 
