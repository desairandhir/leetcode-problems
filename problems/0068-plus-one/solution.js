/**
 * @param {number[]} digits
 * @return {number[]}
 */
var plusOne = function (digits) {
  for (let i = digits.length - 1; i >= 0; i--) {
    if (digits[i] < 9) {
      digits[i]++;
      return digits;
    }

    digits[i] = 0;
  }

  digits.unshift(1);

  return digits;
};

let result = plusOne([1, 2, 3]);
let result2 = plusOne([4, 3, 2, 1]);

console.log(result); // Output: [1, 2, 4]
console.log(result2); // Output: [4, 3, 2, 2]
