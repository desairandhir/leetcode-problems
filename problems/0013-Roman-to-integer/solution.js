/**
 * @param {string} s
 * @return {number}
 */
var romanToInt = function (s) {
  const roman = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  let result = 0;
  for (let i = 0; i < s.length; i++) {
    if (roman[s[i]] < roman[s[i + 1]]) {
      result = result - roman[s[i]];
    } else {
      result = result + roman[s[i]];
    }
  }
  return result;
};

let result = romanToInt("III"); // Output: 3
let result2 = romanToInt("IV"); // Output: 4
let result3 = romanToInt("IX"); // Output: 9
let result4 = romanToInt("LVIII"); // Output: 58

console.log(result);
console.log(result2);
console.log(result3);
console.log(result4);
