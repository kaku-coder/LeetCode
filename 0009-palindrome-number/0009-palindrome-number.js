/**
 * @param {number} x
 * @return {boolean}
 */
var isPalindrome = function(x) {
    let stringNumber = String(x).split("").reverse().join("")
    let number = Number(stringNumber)
    if(x === number){
        return true
    }
    else return false
};