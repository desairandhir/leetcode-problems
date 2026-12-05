/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLastWord = function (s) {
  let count = 0;
  let i = s.length - 1;

  // Ignore trailing spaces
  while (i >= 0 && s[i] === " ") {
    i--;
  }

  // Count last word characters
  while (i >= 0 && s[i] !== " ") {
    count++;
    i--;
  }

  return count;
};

let result = lengthOfLastWord("Hello World");
let result2 = lengthOfLastWord("luffy is still joyboy");
let result3 = lengthOfLastWord("   fly me   to   the moon  ");

console.log(result); // Output: 5
console.log(result2); // Output: 6
console.log(result3); // Output: 4
