/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function (nums, k) {
    k = k % nums.length;
    function reverse(i, j) {
        while (i < j) {
            let temp = nums[i]
            nums[i] = nums[j]
            nums[j] = temp
            i++
            j--
        }
    }
    reverse(0, nums.length - 1)
    reverse(0, k - 1)
    reverse(k, nums.length - 1)
    // k = k%nums.length
    // for (let j = 0; j < k; j++) {
    //     let lastindex = nums[nums.length - 1]
    //     for (let i = nums.length - 2; i >= 0; i--) {
    //         nums[i + 1] = nums[i]
    //     }
    //     nums[0] = lastindex
    // }
    // return nums
};