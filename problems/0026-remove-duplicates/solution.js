/**
 * @param {number[]} nums
 * @return {number}
 */
var removeDuplicates = function (nums) {
    let i = 0;
    for (let j = 0; j < nums.length; j++) {
        if (nums[i] !== nums[j]) {
            i++;
            nums[i] = nums[j];
        }
    }
    return i + 1;
};

let result = removeDuplicates([1, 1, 2]); // Output: 2
let result2 = removeDuplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4]); // Output: 5
console.log(result);
console.log(result2);