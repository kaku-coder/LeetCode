/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function (nums) {
    const expectedSum = (nums.length * (nums.length + 1)) / 2;
    const actualSum = nums.reduce((sum, number) => sum + number, 0);

    return expectedSum - actualSum;
};

if (typeof module !== "undefined") {
    module.exports = missingNumber;
}
