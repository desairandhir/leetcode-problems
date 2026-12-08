/**
 * @param {number} x
 * @return {number}
 */
var mySqrt = function (x) {
  let i = 0;

  while (i * i <= x) {
    i++;
  }

  return i - 1;
};
let result = mySqrt(8);
let result2 = mySqrt(4);
console.log(result);
console.log(result2);
