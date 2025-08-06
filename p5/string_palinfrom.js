function isPalindrome(str) {
  if (!str || str.length === 1) 
    return true;
    let left = 0;
    let right = str.length - 1;
    while (left < right) {
    if (str[left] !== str[right]) {
      return false; 
    }
    left++;   
    right--;  
  }
  return true; 
}

let text = "hello";
if (isPalindrome(text)) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}
