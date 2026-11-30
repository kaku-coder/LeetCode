/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    let missingNumber;
    for(let i = 0;i<nums.length+1;i++){
        if(!nums.includes(i)){
            missingNumber = i
            break;
        }
    }
    return missingNumber;
};