function countVowels(str) {
  let count = (str.match(/[aeiou]/gi) || []).length;
  console.log(`Number of vowels in "${str}":`, count);
}
countVowels("bake");
