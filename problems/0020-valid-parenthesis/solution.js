/**
 * @param {string} s
 * @return {boolean}
 */
var isValid = function (s) {
  let stack = [];
  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(" || s[i] === "{" || s[i] === "[") {
      stack.push(s[i]);
    } else {
      if (stack.length == 0) return false;
      let top = stack.pop();
      if (
        (s[i] === ")" && top !== "(") ||
        (s[i] === "}" && top !== "{") ||
        (s[i] === "]" && top !== "[")
      ) {
        return false;
      }
    }
  }
  return stack.length === 0;
};
let result = isValid("()");
let result2 = isValid("()[]{}");
let result3 = isValid("(]");

console.log(result); // Output: true
console.log(result2); // Output: true
console.log(result3); // Output: false
