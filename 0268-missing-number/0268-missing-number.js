/**
 * @param {number[]} nums
 * @return {number}
 */
var missingNumber = function(nums) {
    // let missingNumber;
    // for(let i = 0;i<nums.length+1;i++){
    //     if(!nums.includes(i)){
    //         missingNumber = i
    //         break;
    //     }
    // }
    // return missingNumber;

    //1+0+3 = 4 // 0+1+2+3=6 //6-4=2
    let firstsum = 0;
    for(let i = 0;i<nums.length;i++){
        firstsum += nums[i]
    }
  let secondSum = 0;
  for (let i = 0; i <= nums.length; i++) {
    secondSum += i;
  }
    return secondSum-firstsum

};